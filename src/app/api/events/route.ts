import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Event from "@/models/Event";

export async function GET() {
  try {
    await dbConnect();
    const events = await Event.find({}).sort({ order: 1, createdAt: -1 });
    return NextResponse.json(events);
  } catch (error: any) {
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await dbConnect();
    const {
      title,
      description,
      category,
      media,
      order,
      featured,
      displaySection,
    } = await request.json();

    if (!title || title.trim().length < 3) {
      return NextResponse.json(
        { message: "Title must be at least 3 characters long" },
        { status: 400 },
      );
    }
    if (!description || description.trim().length < 10) {
      return NextResponse.json(
        { message: "Description must be at least 10 characters long" },
        { status: 400 },
      );
    }
    if (!media || !Array.isArray(media) || media.length === 0) {
      return NextResponse.json(
        { message: "At least one media item (image or video) is required" },
        { status: 400 },
      );
    }

    const event = new Event({
      title,
      description,
      category,
      displaySection: displaySection || "portfolio",
      media: media || [],
      order: order || 0,
      featured: featured || false,
    });

    const createdEvent = await event.save();
    return NextResponse.json(createdEvent, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
