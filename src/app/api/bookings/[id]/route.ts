import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Booking from "@/models/Booking";
import { verifyAuth, unauthorizedResponse } from "@/lib/auth";

export async function PUT(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    const admin = await verifyAuth(request);
    if (!admin) return unauthorizedResponse();

    const { status } = await request.json();
    const booking = await Booking.findById(params.id);

    if (booking) {
      booking.status = status;
      const updatedBooking = await booking.save();
      return NextResponse.json(updatedBooking);
    } else {
      return NextResponse.json(
        { message: "Booking not found" },
        { status: 404 },
      );
    }
  } catch (error: any) {
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    const admin = await verifyAuth(request);
    if (!admin) return unauthorizedResponse();

    const booking = await Booking.findById(params.id);

    if (booking) {
      await Booking.deleteOne({ _id: booking._id });
      return NextResponse.json({ message: "Booking removed" });
    } else {
      return NextResponse.json(
        { message: "Booking not found" },
        { status: 404 },
      );
    }
  } catch (error: any) {
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
