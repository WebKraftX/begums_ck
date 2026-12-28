import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password_hash: { type: String, required: true },
  name: { type: String, default: "Begum's Owner" },
  role: { type: String, enum: ['owner'], default: 'owner' },
  created_at: { type: Date, default: Date.now },
});

export default mongoose.model('User', userSchema);
