import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema(
  {
    _id: { type: String, default: 'default' },
    owner_name: { type: String, default: 'Begum Sahib', trim: true },
    whatsapp_number: { type: String, default: '919916578600', trim: true },
    timings: { type: String, default: 'Pre-order only · 24 hours ahead', trim: true },
    address: {
      type: String,
      default:
        'House 6/11, Grape Gardens, Behind Crystal Girls School, Near Atfaa School, Austin Town, Neelasandra, Bengaluru, Karnataka 560047',
      trim: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Settings', settingsSchema);
