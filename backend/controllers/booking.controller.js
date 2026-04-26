import Booking from '../models/Booking.model.js';
import nodemailer from 'nodemailer';

// Configure Nodemailer transporter (Fallback to console if credentials missing)
const transporter = nodemailer.createTransport({
  service: 'gmail', // You can change this to another service
  auth: {
    user: process.env.EMAIL_USER || 'placeholder@gmail.com',
    pass: process.env.EMAIL_PASS || 'placeholder_password',
  },
  tls: {
    rejectUnauthorized: false
  }
});

export const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({}).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const createBooking = async (req, res) => {
  try {
    const { name, phone, eventType, date, message } = req.body;

    if (!name || name.trim().length < 2) {
      return res.status(400).json({ message: 'Name is required (min 2 chars)' });
    }
    if (!phone || phone.trim().length < 10) {
      return res.status(400).json({ message: 'A valid phone number is required (min 10 digits)' });
    }

    const booking = new Booking({
      name,
      phone,
      eventType,
      date,
      message,
    });

    const createdBooking = await booking.save();

    // Send Email Notification (Non-blocking)
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      console.log("System: Attempting to send booking notification email...");
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.ADMIN_EMAIL || process.env.EMAIL_USER,
        subject: `New Mirasco Booking: ${eventType} by ${name}`,
        html: `
          <h3>New Bespoke Reservation</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Event Type:</strong> ${eventType}</p>
          <p><strong>Date:</strong> ${new Date(date).toLocaleDateString()}</p>
          <p><strong>Message:</strong> ${message || 'N/A'}</p>
          <br/>
          <p>Please respond to the client promptly.</p>
        `,
      };

      transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
          console.error("❌ NODEMAILER ERROR:", error.message);
          console.error("Check your EMAIL_USER and EMAIL_PASS on Render Dashboard.");
        } else {
          console.log("✅ Booking Email sent successfully: " + info.response);
        }
      });
    } else {
      console.warn("⚠️ EMAIL NOT SENT: EMAIL_USER or EMAIL_PASS missing in environment variables.");
    }

    res.status(201).json(createdBooking);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (booking) {
      booking.status = status;
      const updatedBooking = await booking.save();
      res.json(updatedBooking);
    } else {
      res.status(404).json({ message: 'Booking not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (booking) {
      await Booking.deleteOne({ _id: booking._id });
      res.json({ message: 'Booking removed' });
    } else {
      res.status(404).json({ message: 'Booking not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
