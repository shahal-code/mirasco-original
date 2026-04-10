import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Wedding', 'Corporate', 'Party', 'Showcase']
  },
  media: [{
    url: { type: String, required: true },
    public_id: { type: String, required: true },
    resource_type: { type: String, enum: ['image', 'video'], default: 'image' }
  }],
  order: {
    type: Number,
    default: 0
  },
  featured: {
    type: Boolean,
    default: false
  },
  displaySection: {
    type: String,
    enum: ['portfolio', 'energy', 'moments'],
    default: 'portfolio'
  }
}, { timestamps: true });

export default mongoose.model('Event', eventSchema);
