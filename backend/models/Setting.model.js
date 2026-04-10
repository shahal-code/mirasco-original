import mongoose from 'mongoose';

const settingSchema = new mongoose.Schema({
  whatsappNumber: {
    type: String,
    default: ''
  },
  whatsappCountryCode: {
    type: String,
    default: '91'
  },
  whatsappMessageTemplate: {
    type: String,
    required: true,
    default: 'Hello, I am interested in your services for my event.'
  }
}, { timestamps: true });

export default mongoose.model('Setting', settingSchema);
