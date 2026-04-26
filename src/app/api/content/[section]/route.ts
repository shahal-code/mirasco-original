import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import SiteContent from "@/models/SiteContent";

export async function GET(
  request: Request,
  { params }: { params: { section: string } },
) {
  try {
    await dbConnect();
    const { section } = params;
    const content = await SiteContent.find({ section });
    return NextResponse.json(content);
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
