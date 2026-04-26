import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Event from "@/models/Event";
import { verifyAuth, unauthorizedResponse } from "@/lib/auth";

export async function GET(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    await dbConnect();
    const event = await Event.findById(params.id);
    if (!event)
      return NextResponse.json({ message: "Event not found" }, { status: 404 });
    return NextResponse.json(event);
  } catch (error: any) {
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    const admin = await verifyAuth(request);
    if (!admin) return unauthorizedResponse();

    const {
      title,
      description,
      category,
      media,
      order,
      featured,
      displaySection,
    } = await request.json();

    const event = await Event.findById(params.id);
    if (!event)
      return NextResponse.json({ message: "Event not found" }, { status: 404 });

    event.title = title || event.title;
    event.description = description || event.description;
    event.category = category || event.category;
    event.displaySection =
      displaySection !== undefined ? displaySection : event.displaySection;
    event.media = media !== undefined ? media : event.media;
    event.order = order !== undefined ? order : event.order;
    event.featured = featured !== undefined ? featured : event.featured;

    const updatedEvent = await event.save();
    return NextResponse.json(updatedEvent);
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

    const event = await Event.findById(params.id);
    if (!event)
      return NextResponse.json({ message: "Event not found" }, { status: 404 });

    await Event.deleteOne({ _id: event._id });
    return NextResponse.json({ message: "Event removed" });
  } catch (error: any) {
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
