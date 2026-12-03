import mongoose from 'mongoose';

const locationSchema = new mongoose.Schema(
  {
    city: { type: String, required: true },
    country: { type: String, required: true },
    region: { type: String, required: true },
    hubName: { type: String, required: true },
    responseTime: { type: String, required: true },
    activePlumbers: { type: Number, required: true },
    address: { type: String, required: true },
    phone: { type: String, required: true },
    zipCodes: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.model('Location', locationSchema);
