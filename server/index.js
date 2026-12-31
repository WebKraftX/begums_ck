import dotenv from 'dotenv';
import dns from 'node:dns';
import path from 'node:path';

dotenv.config();
dns.setServers(['8.8.8.8', '1.1.1.1']);
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Dish from './models/Dish.js';
import Order from './models/Order.js';
import Counter from './models/Counter.js';
import User from './models/User.js';
import Settings from './models/Settings.js';
import { seedDatabase } from './seed.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT) || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'begums-royal-kitchen-jwt-secret-2026';

app.use(cors());
app.use(express.json());

function requireOwnerAuth(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
  if (!token) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    if (payload.role !== 'owner') {
      return res.status(403).json({ error: 'Owner access required' });
    }
    req.user = payload;
    return next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired session' });
  }
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, db: mongoose.connection.readyState === 1 });
});

// Ensure DB on Vercel serverless cold start; fail fast locally when DB is disconnected
app.use('/api', async (req, res, next) => {
  if (req.path === '/health') return next();
  if (mongoose.connection.readyState !== 1) {
    if (process.env.VERCEL) {
      try {
        await ensureDbConnected();
      } catch (err) {
        return res.status(503).json({
          error: err?.message || 'Database connection failed',
        });
      }
    } else {
      return res.status(503).json({
        error: 'Database unavailable (check MongoDB Atlas IP whitelist)',
      });
    }
  }
  return next();
});

// Public read-only dishes for the customer menu
app.get('/api/dishes', async (_req, res) => {
  try {
    const dishes = await Dish.find().sort({ sort_order: 1 }).lean();
    res.json({ dishes });
  } catch (err) {
    console.error('GET /api/dishes failed:', err);
    res.status(500).json({ error: 'Failed to load dishes' });
  }
});

async function expireStalePendingOrders() {
  const cutoff = new Date(Date.now() - 10 * 60 * 1000);
  await Order.updateMany(
    { status: 'pending_sent', created_at: { $lt: cutoff } },
    { $set: { status: 'abandoned' } }
  );
}

// Public preview of the next human-readable order number (does not increment counter)
app.get('/api/orders/next-number', async (_req, res) => {
  try {
    const counter = await Counter.findById('order_number').lean();
    const nextSeq = (counter?.seq || 0) + 1;
    res.json({ order_number: `BB-${String(nextSeq).padStart(4, '0')}` });
  } catch (err) {
    console.error('GET /api/orders/next-number failed:', err);
    res.status(500).json({ error: 'Failed to preview order number' });
  }
});

// Public customer order creation -> saves as 'pending_sent' until customer confirms sent on WhatsApp
app.post('/api/orders', async (req, res) => {
  try {
    const { customer_name, phone = '', items } = req.body || {};
    if (!customer_name || typeof customer_name !== 'string' || !customer_name.trim()) {
      return res.status(400).json({ error: 'Customer name is required' });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'At least one dish is required' });
    }

    const dbDishes = await Dish.find().lean();
    const dishMap = new Map(dbDishes.map((d) => [d.id, d]));

    const normalizedItems = items.map((item) => {
      const matched = item.dish_id ? dishMap.get(item.dish_id) : null;
      const qty = Math.max(1, Math.floor(Number(item.qty) || 1));
      const price = matched ? matched.price : Math.max(0, Number(item.price) || 0);
      return {
        dish_id: matched ? matched.id : String(item.dish_id || ''),
        dish_name: matched ? matched.name : String(item.dish_name || 'Dish'),
        qty,
        price,
        unit: matched ? matched.unit : String(item.unit ?? '/kg'),
      };
    });

    const total = normalizedItems.reduce((sum, it) => sum + it.price * it.qty, 0);

    const counter = await Counter.findByIdAndUpdate(
      'order_number',
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );
    const order_number = `BB-${String(counter.seq).padStart(4, '0')}`;

    const order = await Order.create({
      order_number,
      customer_name: customer_name.trim(),
      phone: String(phone || '').trim(),
      items: normalizedItems,
      total,
      status: 'pending_sent',
    });

    return res.status(201).json({
      order: {
        id: order._id,
        order_number: order.order_number,
        customer_name: order.customer_name,
        phone: order.phone,
        items: order.items,
        total: order.total,
        status: order.status,
        created_at: order.created_at,
      },
    });
  } catch (err) {
    console.error('POST /api/orders failed:', err);
    return res.status(500).json({ error: 'Failed to create order' });
  }
});

// Customer confirms they actually sent the WhatsApp message -> transitions 'pending_sent' -> 'new'
app.post('/api/orders/:id/confirm-sent', async (req, res) => {
  try {
    const order = await Order.findOneAndUpdate(
      { _id: req.params.id, status: 'pending_sent' },
      { $set: { status: 'new' } },
      { new: true }
    ).lean();
    if (!order) {
      return res.status(404).json({ error: 'Pending order not found' });
    }
    return res.json({
      order: {
        id: order._id,
        order_number: order.order_number,
        status: order.status,
      },
    });
  } catch (err) {
    console.error('POST /api/orders/:id/confirm-sent failed:', err);
    return res.status(500).json({ error: 'Failed to confirm order' });
  }
});

// Owner Auth — email + password login only (no signup)
app.post('/api/auth/login', async (req, res) => {
  try {
    await ensureDbConnected();
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }
    const user = await User.findOne({ email: String(email).toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const valid = await bcrypt.compare(String(password), user.password_hash);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign(
      { sub: user._id.toString(), email: user.email, role: user.role, name: user.name },
      JWT_SECRET,
      { expiresIn: '7d' }
    );
    return res.json({
      token,
      user: { email: user.email, name: user.name, role: user.role },
    });
  } catch (err) {
    console.error('POST /api/auth/login failed:', err);
    return res.status(500).json({ error: 'Login failed' });
  }
});

app.get('/api/auth/me', requireOwnerAuth, (req, res) => {
  res.json({ user: { email: req.user.email, name: req.user.name, role: req.user.role } });
});

// Public read-only restaurant settings (WhatsApp number, timings, address, owner_name)
app.get('/api/settings', async (_req, res) => {
  try {
    let settings = await Settings.findById('default').lean();
    if (!settings) {
      settings = await Settings.create({ _id: 'default' });
    }
    res.json({
      settings: {
        owner_name: settings.owner_name,
        whatsapp_number: settings.whatsapp_number,
        timings: settings.timings,
        address: settings.address,
      },
    });
  } catch (err) {
    console.error('GET /api/settings failed:', err);
    res.status(500).json({ error: 'Failed to load settings' });
  }
});

// Owner-only settings update
app.put('/api/settings', requireOwnerAuth, async (req, res) => {
  try {
    const { owner_name, whatsapp_number, timings, address } = req.body || {};
    const update = {};
    if (typeof owner_name === 'string' && owner_name.trim()) update.owner_name = owner_name.trim();
    if (typeof whatsapp_number === 'string' && whatsapp_number.trim()) {
      update.whatsapp_number = whatsapp_number.trim();
    }
    if (typeof timings === 'string' && timings.trim()) update.timings = timings.trim();
    if (typeof address === 'string' && address.trim()) update.address = address.trim();

    const settings = await Settings.findByIdAndUpdate(
      'default',
      { $set: update },
      { new: true, upsert: true }
    ).lean();

    res.json({
      settings: {
        owner_name: settings.owner_name,
        whatsapp_number: settings.whatsapp_number,
        timings: settings.timings,
        address: settings.address,
      },
    });
  } catch (err) {
    console.error('PUT /api/settings failed:', err);
    res.status(500).json({ error: 'Failed to update settings' });
  }
});

// Owner-only orders list (auto-expires stale pending orders; excludes pending_sent)
app.get('/api/orders', requireOwnerAuth, async (_req, res) => {
  try {
    await expireStalePendingOrders();
    const orders = await Order.find({ status: { $ne: 'pending_sent' } })
      .sort({ created_at: -1 })
      .lean();
    res.json({
      orders: orders.map((o) => ({
        id: o._id,
        order_number: o.order_number,
        customer_name: o.customer_name,
        phone: o.phone,
        items: o.items,
        total: o.total,
        status: o.status === 'done' ? 'completed' : o.status,
        created_at: o.created_at,
      })),
    });
  } catch (err) {
    console.error('GET /api/orders failed:', err);
    res.status(500).json({ error: 'Failed to load orders' });
  }
});

// Owner-only order status update ('new' / 'accepted' / 'completed' / 'cancelled')
app.patch('/api/orders/:id', requireOwnerAuth, async (req, res) => {
  try {
    const { status } = req.body || {};
    if (!['new', 'accepted', 'completed', 'cancelled'].includes(status)) {
      return res
        .status(400)
        .json({ error: 'Status must be "new", "accepted", "completed", or "cancelled"' });
    }
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).lean();
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    return res.json({
      order: {
        id: order._id,
        order_number: order.order_number,
        customer_name: order.customer_name,
        phone: order.phone,
        items: order.items,
        total: order.total,
        status: order.status,
        created_at: order.created_at,
      },
    });
  } catch (err) {
    console.error('PATCH /api/orders/:id failed:', err);
    return res.status(500).json({ error: 'Failed to update order' });
  }
});

if (process.env.NODE_ENV === 'production' && !process.env.VERCEL) {
  const distPath = path.resolve(__dirname, '../dist');
  app.use(express.static(distPath));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI;
let connectPromise = null;

async function ensureDbConnected() {
  if (mongoose.connection.readyState === 1) return true;
  if (!mongoUri) {
    throw new Error('MONGO_URI is not set in .env');
  }
  if (!connectPromise) {
    connectPromise = mongoose
      .connect(mongoUri, { serverSelectionTimeoutMS: 8000 })
      .then(async () => {
        console.log('MongoDB Connected Successfully');
        await seedDatabase();
        await expireStalePendingOrders();
        return true;
      })
      .catch((error) => {
        connectPromise = null;
        throw error;
      });
  }
  return connectPromise;
}

if (!process.env.VERCEL) {
  ensureDbConnected().catch((error) => {
    console.log('MongoDB Error:', error.message || error);
    setTimeout(() => {
      ensureDbConnected().catch(() => {});
    }, 15000);
  });

  setInterval(() => {
    if (mongoose.connection.readyState === 1) {
      expireStalePendingOrders().catch(() => {});
    }
  }, 60 * 1000);

  app.listen(PORT, () => {
    console.log(`Begum's API server running on http://localhost:${PORT}`);
  });
}

export default app;
