import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Testimonial from "@/models/Testimonial";
import { verifyAuth, unauthorizedResponse } from "@/lib/auth";

export async function PUT(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    const admin = await verifyAuth(request);
    if (!admin) return unauthorizedResponse();

    const { author, role, quote, order } = await request.json();
    const testimonial = await Testimonial.findById(params.id);
    if (!testimonial)
      return NextResponse.json(
        { message: "Testimonial not found" },
        { status: 404 },
      );

    testimonial.author = author || testimonial.author;
    testimonial.role = role || testimonial.role;
    testimonial.quote = quote || testimonial.quote;
    testimonial.order = order !== undefined ? order : testimonial.order;

    const updated = await testimonial.save();
    return NextResponse.json(updated);
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    const admin = await verifyAuth(request);
    if (!admin) return unauthorizedResponse();

    const testimonial = await Testimonial.findById(params.id);
    if (!testimonial)
      return NextResponse.json(
        { message: "Testimonial not found" },
        { status: 404 },
      );

    await Testimonial.deleteOne({ _id: testimonial._id });
    return NextResponse.json({ message: "Testimonial removed" });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
