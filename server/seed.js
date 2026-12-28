import bcrypt from 'bcryptjs';
import Dish from './models/Dish.js';
import User from './models/User.js';
import Order from './models/Order.js';
import Counter from './models/Counter.js';
import Settings from './models/Settings.js';

const INITIAL_DISHES = [
  {
    id: 'chicken-kebab',
    name: 'Chicken Kebab',
    price: 1600,
    unit: '/kg',
    description:
      'Tender chicken steeped overnight in saffron and royal spices, flame-grilled over charcoal.',
    badge: 'House Special',
    category: 'chicken',
    sub_category: 'starter',
    image_url: '/images/chicken-kebab.jpg',
    sort_order: 1,
  },
  {
    id: 'chilli-chicken-dry',
    name: 'Chilli Chicken Dry',
    price: 1600,
    unit: '/kg',
    description:
      'Wok-tossed in bold Hyderabadi peppers and aromatic spices, finished with a smoky char.',
    badge: 'Spicy Delight',
    category: 'chicken',
    sub_category: 'starter',
    image_url: '/images/chilli-chicken-dry.jpg',
    sort_order: 2,
  },
  {
    id: 'pepper-mutton-chops',
    name: 'Pepper Mutton Chops',
    price: 2900,
    unit: '/kg',
    description:
      'Crushed black pepper and smoked spices slow-roasted into prime chops.',
    badge: "Chef's Crown",
    category: 'mutton',
    sub_category: 'starter',
    image_url: '/images/pepper-mutton-chops.jpg',
    sort_order: 3,
  },
  {
    id: 'boneless-palwa-chosh',
    name: 'Boneless Palwa Chosh',
    price: 2900,
    unit: '/kg',
    description:
      'A rare Nizami heirloom — tender boneless mutton seared in ghee with cracked pepper and royal spices.',
    badge: 'Nizami Heirloom',
    category: 'mutton',
    sub_category: 'starter',
    image_url: '/images/boneless-palwa-chosh.jpg',
    sort_order: 4,
  },
  {
    id: 'butter-chicken',
    name: 'Butter Chicken',
    price: 1900,
    unit: '/kg',
    description:
      'Velvety makhani gravy, tandoor-smoked chicken, cream and kasuri methi.',
    badge: '',
    category: 'chicken',
    sub_category: 'gravy',
    image_url: '/images/butter-chicken.jpg',
    sort_order: 5,
  },
  {
    id: 'chicken-hyderabadi-koorma',
    name: 'Chicken Hyderabadi Koorma',
    price: 1900,
    unit: '/kg',
    description:
      'Fried onions, yogurt and whole garam masala, finished on slow dum.',
    badge: '',
    category: 'chicken',
    sub_category: 'gravy',
    image_url: '/images/chicken-koorma.jpg',
    sort_order: 6,
  },
  {
    id: 'mutton-nihari',
    name: 'Mutton Nihari',
    price: 3500,
    unit: '/kg',
    description:
      'Overnight-simmered marrow-rich stew touched with saffron and mace.',
    badge: 'Royal Signature',
    category: 'mutton',
    sub_category: 'gravy',
    image_url: '/images/mutton-nihari.jpg',
    sort_order: 7,
  },
  {
    id: 'mutton-pasinpey',
    name: 'Mutton Pasinpey',
    price: 3500,
    unit: '/kg',
    description:
      'A deep-flavoured, slow-cooked Nizami delicacy for true connoisseurs.',
    badge: '',
    category: 'mutton',
    sub_category: 'gravy',
    image_url: '/images/mutton-pasinpey.jpg',
    sort_order: 8,
  },
  {
    id: 'mutton-maragh',
    name: 'Mutton Maragh',
    price: 3500,
    unit: '/kg',
    description:
      'Silky, peppery Hyderabadi marag — warm, comforting and restorative.',
    badge: '',
    category: 'mutton',
    sub_category: 'gravy',
    image_url: '/images/maragh-mutton.jpg',
    sort_order: 9,
  },
  {
    id: 'chicken-dum-biryani',
    name: 'Chicken Dum Biryani (Basmati Rice)',
    price: 1200,
    unit: '/kg',
    description:
      'Saffron basmati & chicken on slow dum. Served with raita, mirchi salan & zafrani keer.',
    badge: 'Feast Favourite',
    category: 'chicken',
    sub_category: 'biryani',
    image_url: '/images/chicken-biryani.jpg',
    sort_order: 10,
  },
  {
    id: 'mutton-dum-biryani',
    name: 'Mutton Dum Biryani (Basmati Rice)',
    price: 2700,
    unit: '/kg',
    description:
      'Prime mutton & saffron basmati on dum. Served with raita, mirchi salan & zafrani keer.',
    badge: 'Royal Signature',
    category: 'mutton',
    sub_category: 'biryani',
    image_url: '/images/mutton-biryani.jpg',
    sort_order: 11,
  },
  {
    id: 'zafrani-kheer',
    name: 'Zafrani Kheer',
    price: 700,
    unit: '',
    description:
      'Slow-reduced milk, aged basmati, saffron, dry fruits and rose.',
    badge: '',
    category: 'sweets',
    sub_category: 'dessert',
    image_url: '/images/zafrani-kheer.jpg',
    sort_order: 12,
  },
  {
    id: 'qubani-ka-meetha',
    name: 'Qubani ka Meetha',
    price: 1500,
    unit: '',
    description:
      "The Nizam's favourite — royal apricot stew crowned with malai.",
    badge: '',
    category: 'sweets',
    sub_category: 'dessert',
    image_url: '/images/qubani-ka-meetha.jpg',
    sort_order: 13,
  },
];

export async function seedDatabase() {
  const dishCount = await Dish.countDocuments();
  if (dishCount === 0) {
    await Dish.insertMany(INITIAL_DISHES);
    console.log(`Seeded ${INITIAL_DISHES.length} dishes into MongoDB.`);
  }

  const adminEmail = (process.env.ADMIN_EMAIL || 'owner@begumskitchen.in').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'Begums@2026';
  const existingOwner = await User.findOne({ email: adminEmail });
  if (!existingOwner) {
    const password_hash = await bcrypt.hash(adminPassword, 10);
    await User.create({
      email: adminEmail,
      password_hash,
      name: "Begum's Owner",
      role: 'owner',
    });
    console.log(`Seeded owner account: ${adminEmail}`);
  }

  const existingSettings = await Settings.findById('default');
  if (!existingSettings) {
    await Settings.create({ _id: 'default' });
    console.log('Seeded default restaurant settings.');
  }

  const seedDemoOrders = process.env.SEED_DEMO_ORDERS !== 'false';
  const orderCount = await Order.countDocuments();
  if (seedDemoOrders && orderCount === 0) {
    const now = Date.now();
    const min = 60 * 1000;
    const hr = 60 * min;
    const day = 24 * hr;

    const demoOrders = [
      {
        order_number: 'BB-0001',
        customer_name: 'Amaanullah Khan',
        phone: '+91 98450 11223',
        items: [
          { dish_id: 'mutton-dum-biryani', dish_name: 'Mutton Dum Biryani (Basmati Rice)', qty: 2, price: 2700, unit: '/kg' },
          { dish_id: 'chicken-kebab', dish_name: 'Chicken Kebab', qty: 1, price: 1600, unit: '/kg' },
        ],
        total: 7000,
        status: 'completed',
        is_demo: true,
        created_at: new Date(now - 2 * day),
      },
      {
        order_number: 'BB-0002',
        customer_name: 'Farhana Begum',
        phone: '+91 99001 44556',
        items: [
          { dish_id: 'chicken-dum-biryani', dish_name: 'Chicken Dum Biryani (Basmati Rice)', qty: 3, price: 1200, unit: '/kg' },
          { dish_id: 'qubani-ka-meetha', dish_name: 'Qubani ka Meetha', qty: 1, price: 1500, unit: '' },
        ],
        total: 5100,
        status: 'completed',
        is_demo: true,
        created_at: new Date(now - 3 * hr),
      },
      {
        order_number: 'BB-0003',
        customer_name: 'Rohan Deshmukh',
        phone: '+91 97412 88990',
        items: [
          { dish_id: 'butter-chicken', dish_name: 'Butter Chicken', qty: 1, price: 1900, unit: '/kg' },
          { dish_id: 'zafrani-kheer', dish_name: 'Zafrani Kheer', qty: 2, price: 700, unit: '' },
        ],
        total: 3300,
        status: 'cancelled',
        is_demo: true,
        created_at: new Date(now - 2 * hr),
      },
      {
        order_number: 'BB-0004',
        customer_name: 'Zoya Siddiqui',
        phone: '+91 98861 33445',
        items: [
          { dish_id: 'mutton-nihari', dish_name: 'Mutton Nihari', qty: 1, price: 3500, unit: '/kg' },
          { dish_id: 'pepper-mutton-chops', dish_name: 'Pepper Mutton Chops', qty: 1, price: 2900, unit: '/kg' },
        ],
        total: 6400,
        status: 'accepted',
        is_demo: true,
        created_at: new Date(now - 45 * min),
      },
      {
        order_number: 'BB-0005',
        customer_name: 'Imran Qureshi',
        phone: '+91 96111 77889',
        items: [
          { dish_id: 'chicken-dum-biryani', dish_name: 'Chicken Dum Biryani (Basmati Rice)', qty: 2, price: 1200, unit: '/kg' },
          { dish_id: 'chilli-chicken-dry', dish_name: 'Chilli Chicken Dry', qty: 1, price: 1600, unit: '/kg' },
        ],
        total: 4000,
        status: 'new',
        is_demo: true,
        created_at: new Date(now - 10 * min),
      },
    ];

    await Order.insertMany(demoOrders);
    await Counter.findByIdAndUpdate(
      'order_number',
      { $set: { seq: demoOrders.length } },
      { upsert: true }
    );
    console.log(`Seeded ${demoOrders.length} temporary demo orders into MongoDB.`);
  }
}
