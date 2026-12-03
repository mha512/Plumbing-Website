import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    bookingCode: { type: String, required: true, unique: true },
    customerName: { type: String, required: true },
    customerPhone: { type: String, required: true },
    customerEmail: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    serviceTitle: { type: String, required: true },
    plumberName: { type: String, default: 'Auto-Assigned Nearest Master' },
    urgency: { type: String, enum: ['Standard', 'Same-Day', 'Emergency 30-Min'], default: 'Standard' },
    scheduledDate: { type: String, required: true },
    notes: { type: String },
    estimatedPrice: { type: Number, required: true },
    status: {
      type: String,
      enum: ['Confirmed', 'Dispatched', 'In Progress', 'Completed'],
      default: 'Confirmed',
    },
  },
  { timestamps: true }
);

export default mongoose.model('Booking', bookingSchema);
