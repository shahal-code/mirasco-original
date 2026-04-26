import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Reel from "@/models/Reel";
import { verifyAuth, unauthorizedResponse } from "@/lib/auth";

export async function PUT(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    const admin = await verifyAuth(request);
    if (!admin) return unauthorizedResponse();

    const { title, videoUrl, order } = await request.json();
    const reel = await Reel.findById(params.id);
    if (!reel)
      return NextResponse.json({ message: "Reel not found" }, { status: 404 });

    reel.title = title !== undefined ? title : reel.title;
    reel.videoUrl = videoUrl || reel.videoUrl;
    reel.order = order !== undefined ? order : reel.order;

    const updated = await reel.save();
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

    const reel = await Reel.findById(params.id);
    if (!reel)
      return NextResponse.json({ message: "Reel not found" }, { status: 404 });

    await Reel.deleteOne({ _id: reel._id });
    return NextResponse.json({ message: "Reel removed" });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
