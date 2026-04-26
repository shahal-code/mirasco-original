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
          <div style="background-color: #0D0D0D; padding: 40px 20px; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #ffffff; text-align: center;">
            <!-- Logo Container -->
            <div style="margin-bottom: 40px;">
              <img src="https://www.mirasco.in/assets/mirasco-logo-transparent-BInaH6r2.png" alt="Mirasco" style="height: 60px; width: auto;" />
            </div>

            <!-- Main Content Card -->
            <div style="max-width: 600px; margin: 0 auto; background-color: #1A1A1A; border: 1px solid #333; border-radius: 20px; padding: 40px; text-align: left; box-shadow: 0 20px 40px rgba(0,0,0,0.5);">
              <h2 style="color: #E8D5B5; font-size: 24px; font-weight: 300; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 30px; border-bottom: 1px solid #333; padding-bottom: 20px;">
                New Bespoke Reservation
              </h2>

              <div style="margin-bottom: 25px;">
                <p style="color: #888; font-size: 10px; text-transform: uppercase; tracking: 2px; margin: 0 0 5px 0;">Client Name</p>
                <p style="color: #fff; font-size: 18px; margin: 0;">${name}</p>
              </div>

              <div style="margin-bottom: 25px;">
                <p style="color: #888; font-size: 10px; text-transform: uppercase; tracking: 2px; margin: 0 0 5px 0;">Contact Number</p>
                <p style="color: #fff; font-size: 18px; margin: 0;">${phone}</p>
              </div>

              <div style="margin-bottom: 25px;">
                <p style="color: #888; font-size: 10px; text-transform: uppercase; tracking: 2px; margin: 0 0 5px 0;">Event Type</p>
                <span style="display: inline-block; background-color: #E8D5B5; color: #0D0D0D; padding: 4px 12px; border-radius: 4px; font-size: 12px; font-weight: bold; text-transform: uppercase;">${eventType}</span>
              </div>

              <div style="margin-bottom: 25px;">
                <p style="color: #888; font-size: 10px; text-transform: uppercase; tracking: 2px; margin: 0 0 5px 0;">Requested Date</p>
                <p style="color: #fff; font-size: 18px; margin: 0;">${new Date(date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
              </div>

              <div style="margin-bottom: 30px;">
                <p style="color: #888; font-size: 10px; text-transform: uppercase; tracking: 2px; margin: 0 0 5px 0;">Personal Message</p>
                <p style="color: #ccc; font-size: 15px; line-height: 1.6; font-style: italic; background-color: #222; padding: 15px; border-radius: 10px; margin: 5px 0 0 0;">"${message || 'No additional details provided.'}"</p>
              </div>

              <div style="text-align: center; margin-top: 40px; padding-top: 30px; border-t: 1px solid #333;">
                <p style="color: #E8D5B5; font-size: 12px; font-weight: bold; letter-spacing: 1px;">Action required: Contact the client promptly.</p>
              </div>
            </div>

            <!-- Footer -->
            <div style="margin-top: 40px; color: #444; font-size: 10px; text-transform: uppercase; letter-spacing: 3px;">
              Kerala &bull; Dubai &bull; London
            </div>
          </div>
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
