import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Reel from "@/models/Reel";

export async function GET() {
  try {
    await dbConnect();
    const reels = await Reel.find({}).sort({ order: 1 });
    return NextResponse.json(reels);
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await dbConnect();
    const { title, videoUrl } = await request.json();
    const reel = await Reel.create({ title, videoUrl });
    return NextResponse.json(reel, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}
