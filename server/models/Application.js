import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    city: { type: String, required: true },
    experienceYears: { type: Number, required: true },
    specialty: { type: String, required: true },
    licenseNumber: { type: String, required: true },
    status: { type: String, default: 'Under Review' },
  },
  { timestamps: true }
);

export default mongoose.model('Application', applicationSchema);
