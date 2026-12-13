import mongoose from 'mongoose';

const galeriSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      default: '',
    },
    image: {
      type: String,
      default: null,
      required: true,
    },
    imagePublicId: {
      type: String,
      default: null,
    },
    category: {
      type: String,
      default: '3/4',
    },
  },
  { timestamps: true }
);

const Image = mongoose.models.Image || mongoose.model('Image', galeriSchema);

export default Image;