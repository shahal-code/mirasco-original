import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Booking from "@/models/Booking";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER || "placeholder@gmail.com",
    pass: process.env.EMAIL_PASS || "placeholder_password",
  },
  tls: {
    rejectUnauthorized: false,
  },
});

export async function GET() {
  try {
    await dbConnect();
    const bookings = await Booking.find({}).sort({ createdAt: -1 });
    return NextResponse.json(bookings);
  } catch (error: any) {
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await dbConnect();
    const { name, phone, eventType, date, message } = await request.json();

    if (!name || name.trim().length < 2) {
      return NextResponse.json(
        { message: "Name is required (min 2 chars)" },
        { status: 400 },
      );
    }
    if (!phone || phone.trim().length < 10) {
      return NextResponse.json(
        { message: "A valid phone number is required (min 10 digits)" },
        { status: 400 },
      );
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
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.ADMIN_EMAIL || process.env.EMAIL_USER,
        subject: `New Mirasco Booking: ${eventType} by ${name}`,
        html: `
          <div style="background-color: #0D0D0D; padding: 40px 20px; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #ffffff; text-align: center;">
            <div style="max-width: 600px; margin: 0 auto; background-color: #1A1A1A; border: 1px solid #333; border-radius: 20px; padding: 40px; text-align: left; box-shadow: 0 20px 40px rgba(0,0,0,0.5);">
              <h2 style="color: #E8D5B5; font-size: 24px; font-weight: 300; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 30px; border-bottom: 1px solid #333; padding-bottom: 20px;">
                New Bespoke Reservation
              </h2>
              <p><strong>Client Name:</strong> ${name}</p>
              <p><strong>Contact Number:</strong> ${phone}</p>
              <p><strong>Event Type:</strong> ${eventType}</p>
              <p><strong>Requested Date:</strong> ${new Date(date).toLocaleDateString()}</p>
              <p><strong>Message:</strong> ${message || "No additional details provided."}</p>
            </div>
          </div>
        `,
      };

      try {
        await transporter.sendMail(mailOptions);
      } catch (err) {
        console.error("Email error:", err);
      }
    }

    return NextResponse.json(createdBooking, { status: 201 });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
