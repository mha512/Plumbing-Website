import mongoose from 'mongoose';

const plumberSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    specialty: { type: String, required: true },
    rating: { type: Number, default: 4.9 },
    reviewsCount: { type: String, default: '4.2k' },
    startingPrice: { type: Number, required: true },
    experienceYears: { type: Number, default: 8 },
    city: { type: String, required: true },
    avatar: { type: String, required: true },
    frameColor: { type: String, default: '#F6E08D' },
    available: { type: Boolean, default: true },
    certifications: [{ type: String }],
    completedJobs: { type: Number, default: 1200 },
    bio: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model('Plumber', plumberSchema);
