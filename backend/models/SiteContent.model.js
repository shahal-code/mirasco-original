import mongoose from 'mongoose';

const siteContentSchema = new mongoose.Schema({
  key: {
    type: String,
    required: true,
    unique: true, // e.g. "hero_headline", "about_stats"
    index: true
  },
  value: {
    type: mongoose.Schema.Types.Mixed, // Can be string, object, or array
    required: true
  },
  section: {
    type: String,
    required: true,
    enum: ['hero', 'about', 'stats', 'social', 'production', 'stages']
  }
}, { timestamps: true });

export default mongoose.model('SiteContent', siteContentSchema);
