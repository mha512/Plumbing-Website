import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: {
      type: String,
      required: true,
      enum: ['Emergency', 'Pipe & Leak', 'Drainage', 'Heating & Boiler', 'Smart Systems', 'Remodeling'],
    },
    description: { type: String, required: true },
    startingPrice: { type: Number, required: true },
    duration: { type: String, required: true },
    warranty: { type: String, default: '2-Year International Warranty' },
    features: [{ type: String }],
    iconName: { type: String, default: 'Wrench' },
    popular: { type: Boolean, default: false },
    responseSla: { type: String, default: '30 mins' },
  },
  { timestamps: true }
);

export default mongoose.model('Service', serviceSchema);
