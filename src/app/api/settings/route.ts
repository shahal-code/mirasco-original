import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Setting from "@/models/Setting";

export async function GET() {
  try {
    await dbConnect();
    let settings = await Setting.findOne();
    if (!settings) {
      settings = await Setting.create({});
    }
    return NextResponse.json(settings);
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await dbConnect();
    const {
      whatsappNumber,
      whatsappCountryCode,
      whatsappMessageTemplate,
      heroVideoUrl,
      heroVideoRotation,
    } = await request.json();

    // Validation
    if (whatsappNumber && !/^\d+$/.test(whatsappNumber.replace(/\s/g, ""))) {
      return NextResponse.json(
        { message: "WhatsApp number must contain only digits" },
        { status: 400 },
      );
    }
    if (
      whatsappNumber &&
      (whatsappNumber.length < 7 || whatsappNumber.length > 15)
    ) {
      return NextResponse.json(
        { message: "Invalid WhatsApp number length" },
        { status: 400 },
      );
    }

    let settings = await Setting.findOne();

    if (!settings) {
      settings = await Setting.create({});
    }

    settings.whatsappNumber =
      whatsappNumber !== undefined ? whatsappNumber : settings.whatsappNumber;
    settings.whatsappCountryCode =
      whatsappCountryCode !== undefined
        ? whatsappCountryCode
        : settings.whatsappCountryCode;
    settings.whatsappMessageTemplate =
      whatsappMessageTemplate !== undefined
        ? whatsappMessageTemplate
        : settings.whatsappMessageTemplate;
    settings.heroVideoUrl =
      heroVideoUrl !== undefined ? heroVideoUrl : settings.heroVideoUrl;
    settings.heroVideoRotation =
      heroVideoRotation !== undefined
        ? heroVideoRotation
        : settings.heroVideoRotation;

    const updatedSettings = await settings.save();
    return NextResponse.json(updatedSettings);
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  return POST(request);
}
