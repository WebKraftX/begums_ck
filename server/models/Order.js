import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema(
  {
    dish_id: { type: String, default: '' },
    dish_name: { type: String, required: true },
    qty: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0 },
    unit: { type: String, default: '/kg' },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema({
  order_number: { type: String, required: true, unique: true },
  customer_name: { type: String, required: true, trim: true },
  phone: { type: String, default: '', trim: true },
  items: { type: [orderItemSchema], required: true },
  total: { type: Number, required: true, min: 0 },
  status: {
    type: String,
    enum: ['pending_sent', 'new', 'accepted', 'completed', 'cancelled', 'abandoned'],
    default: 'pending_sent',
  },
  is_demo: { type: Boolean, default: false },
  created_at: { type: Date, default: Date.now },
});

export default mongoose.model('Order', orderSchema);
