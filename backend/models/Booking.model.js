import mongoose from 'mongoose';

const ALLOWED_EVENT_TYPES = ['Wedding', 'Corporate', 'Birthday', 'Anniversary', 'Concert', 'Conference', 'Other'];

const bookingSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters'],
    maxlength: [100, 'Name cannot exceed 100 characters'],
    match: [/^[a-zA-Z\s.\-']+$/, 'Name contains invalid characters'],
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
    maxlength: [20, 'Phone number too long'],
    match: [/^[+]?[\d\s\-().]{10,20}$/, 'Phone must be a valid number'],
  },
  eventType: {
    type: String,
    required: [true, 'Event type is required'],
    enum: {
      values: ALLOWED_EVENT_TYPES,
      message: `Event type must be one of: ${ALLOWED_EVENT_TYPES.join(', ')}`,
    },
  },
  date: {
    type: Date,
    required: [true, 'Event date is required'],
    validate: {
      validator: (val) => val > new Date(),
      message: 'Booking date must be in the future',
    },
  },
  message: {
    type: String,
    trim: true,
    maxlength: [1000, 'Message cannot exceed 1000 characters'],
    default: '',
  },
  status: {
    type: String,
    enum: {
      values: ['pending', 'contacted', 'completed'],
      message: 'Status must be pending, contacted, or completed',
    },
    default: 'pending',
  },
}, { timestamps: true });

export default mongoose.model('Booking', bookingSchema);
