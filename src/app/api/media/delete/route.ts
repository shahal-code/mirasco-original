import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";
import { verifyAuth, unauthorizedResponse } from "@/lib/auth";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function DELETE(request: Request) {
  try {
    const admin = await verifyAuth(request);
    if (!admin) return unauthorizedResponse();

    const { url } = await request.json();
    if (!url) {
      return NextResponse.json({ message: "URL is required" }, { status: 400 });
    }

    if (url.includes("cloudinary.com")) {
      const urlParts = url.split("/");
      const fileNameWithExt = urlParts[urlParts.length - 1];
      const folder = urlParts[urlParts.length - 2];
      const fileName = fileNameWithExt.split(".")[0];
      const publicId = folder !== "upload" ? `${folder}/${fileName}` : fileName;

      const isVideo = url.match(/\.(mp4|webm|mov|mkv)$/i);

      await cloudinary.uploader.destroy(publicId, {
        resource_type: isVideo ? "video" : "image",
      });
    }

    return NextResponse.json({ message: "Media deleted successfully" });
  } catch (error: any) {
    console.error("Delete Media Error:", error);
    return NextResponse.json(
      { message: "Failed to delete media" },
      { status: 500 },
    );
  }
}
