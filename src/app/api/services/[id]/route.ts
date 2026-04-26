import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Service from "@/models/Service";
import { verifyAuth, unauthorizedResponse } from "@/lib/auth";

export async function PUT(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    const admin = await verifyAuth(request);
    if (!admin) return unauthorizedResponse();

    const { title, description, tag, image, order } = await request.json();
    const service = await Service.findById(params.id);
    if (!service)
      return NextResponse.json(
        { message: "Service not found" },
        { status: 404 },
      );

    service.title = title || service.title;
    service.description = description || service.description;
    service.tag = tag || service.tag;
    service.image = image || service.image;
    service.order = order !== undefined ? order : service.order;

    const updated = await service.save();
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

    const service = await Service.findById(params.id);
    if (!service)
      return NextResponse.json(
        { message: "Service not found" },
        { status: 404 },
      );

    await Service.deleteOne({ _id: service._id });
    return NextResponse.json({ message: "Service removed" });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
