import mongoose from 'mongoose';

const dishSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    unit: { type: String, default: '/kg' },
    badge: { type: String, default: '' },
    category: {
      type: String,
      required: true,
      enum: ['chicken', 'mutton', 'sweets'],
    },
    sub_category: {
      type: String,
      required: true,
      enum: ['starter', 'gravy', 'biryani', 'dessert'],
    },
    image_url: { type: String, required: true },
    sort_order: { type: Number, default: 0 },
  },
  { timestamps: false }
);

export default mongoose.model('Dish', dishSchema);
