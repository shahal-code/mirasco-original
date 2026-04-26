import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import SiteContent from "@/models/SiteContent";

export async function GET() {
  try {
    await dbConnect();
    const content = await SiteContent.find({});
    return NextResponse.json(content);
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await dbConnect();
    const { key, value, section } = await request.json();

    const content = await SiteContent.findOneAndUpdate(
      { key },
      { value, section },
      { new: true, upsert: true },
    );

    return NextResponse.json(content);
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}
