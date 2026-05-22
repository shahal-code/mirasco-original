import Booking from '../models/Booking.model.js';
import nodemailer from 'nodemailer';

const IS_PROD = process.env.NODE_ENV === 'production';

/**
 * Build the transporter lazily — only if credentials are available.
 * IMPORTANT: rejectUnauthorized must be TRUE in production (was false before — security risk).
 */
const getTransporter = () => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) return null;
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
    tls: {
      rejectUnauthorized: IS_PROD, // true in prod, false only in local dev
    },
  });
};

// ─── GET /api/bookings — admin only ──────────────────────────────────────────
export const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({}).sort({ createdAt: -1 }).lean();
    return res.status(200).json(bookings);
  } catch (err) {
    console.error('[BOOKINGS] getBookings error:', err.message);
    return res.status(500).json({ message: 'Failed to fetch bookings' });
  }
};

// ─── POST /api/bookings — public (validated upstream) ────────────────────────
export const createBooking = async (req, res) => {
  // All validation done upstream in validateCreateBooking middleware
  const { name, phone, eventType, date, message } = req.body;

  try {
    const booking = await Booking.create({ name, phone, eventType, date, message });

    // Send email notification — non-blocking, never throw to client
    sendBookingEmail({ name, phone, eventType, date, message }).catch((err) => {
      console.error('[BOOKINGS] Email notification failed:', err.message);
    });

    return res.status(201).json(booking);
  } catch (err) {
    console.error('[BOOKINGS] createBooking error:', err.message);
    return res.status(500).json({ message: 'Failed to create booking' });
  }
};

// ─── PUT /api/bookings/:id — admin only ──────────────────────────────────────
export const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    booking.status = status;
    const updated = await booking.save();
    return res.status(200).json(updated);
  } catch (err) {
    console.error('[BOOKINGS] updateBookingStatus error:', err.message);
    return res.status(500).json({ message: 'Failed to update booking' });
  }
};

// ─── DELETE /api/bookings/:id — admin only ────────────────────────────────────
export const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    await Booking.deleteOne({ _id: booking._id });
    return res.status(200).json({ message: 'Booking deleted' });
  } catch (err) {
    console.error('[BOOKINGS] deleteBooking error:', err.message);
    return res.status(500).json({ message: 'Failed to delete booking' });
  }
};

// ─── Internal: send booking notification email ────────────────────────────────
async function sendBookingEmail({ name, phone, eventType, date, message }) {
  const transporter = getTransporter();
  if (!transporter) return; // Skip silently if no credentials

  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  const mailOptions = {
    from: `"Mirasco Bookings" <${process.env.EMAIL_USER}>`,
    to: process.env.ADMIN_EMAIL || process.env.EMAIL_USER,
    subject: `New Booking: ${eventType} by ${name}`,
    html: `
      <div style="background:#0D0D0D;padding:40px 20px;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;color:#fff;text-align:center;">
        <div style="margin-bottom:40px;">
          <img src="https://www.mirasco.in/logo.png" alt="Mirasco" style="height:60px;width:auto;" />
        </div>
        <div style="max-width:600px;margin:0 auto;background:#1A1A1A;border:1px solid #333;border-radius:20px;padding:40px;text-align:left;">
          <h2 style="color:#E8D5B5;font-size:24px;font-weight:300;letter-spacing:2px;text-transform:uppercase;margin-bottom:30px;border-bottom:1px solid #333;padding-bottom:20px;">
            New Bespoke Reservation
          </h2>
          <div style="margin-bottom:25px;">
            <p style="color:#888;font-size:10px;text-transform:uppercase;margin:0 0 5px 0;">Client Name</p>
            <p style="color:#fff;font-size:18px;margin:0;">${name}</p>
          </div>
          <div style="margin-bottom:25px;">
            <p style="color:#888;font-size:10px;text-transform:uppercase;margin:0 0 5px 0;">Contact Number</p>
            <p style="color:#fff;font-size:18px;margin:0;">${phone}</p>
          </div>
          <div style="margin-bottom:25px;">
            <p style="color:#888;font-size:10px;text-transform:uppercase;margin:0 0 5px 0;">Event Type</p>
            <span style="display:inline-block;background:#E8D5B5;color:#0D0D0D;padding:4px 12px;border-radius:4px;font-size:12px;font-weight:bold;text-transform:uppercase;">${eventType}</span>
          </div>
          <div style="margin-bottom:25px;">
            <p style="color:#888;font-size:10px;text-transform:uppercase;margin:0 0 5px 0;">Requested Date</p>
            <p style="color:#fff;font-size:18px;margin:0;">${formattedDate}</p>
          </div>
          <div style="margin-bottom:30px;">
            <p style="color:#888;font-size:10px;text-transform:uppercase;margin:0 0 5px 0;">Message</p>
            <p style="color:#ccc;font-size:15px;line-height:1.6;font-style:italic;background:#222;padding:15px;border-radius:10px;margin:5px 0 0 0;">"${message || 'No additional details provided.'}"</p>
          </div>
          <div style="text-align:center;margin-top:40px;padding-top:30px;border-top:1px solid #333;">
            <p style="color:#E8D5B5;font-size:12px;font-weight:bold;letter-spacing:1px;">Action required: Contact the client promptly.</p>
          </div>
        </div>
        <div style="margin-top:40px;color:#444;font-size:10px;text-transform:uppercase;letter-spacing:3px;">
          Kerala &bull; Dubai &bull; London
        </div>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
}
