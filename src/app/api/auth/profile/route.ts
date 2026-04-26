import { NextResponse } from "next/server";
import { verifyAuth, unauthorizedResponse } from "@/lib/auth";
import Admin from "@/models/Admin";

export async function PUT(request: Request) {
  try {
    const admin = await verifyAuth(request);
    if (!admin) return unauthorizedResponse();

    const { currentPassword, newEmail, newPassword } = await request.json();

    // Verify current password
    const isMatch = await admin.matchPassword(currentPassword);
    if (!isMatch) {
      return NextResponse.json(
        { message: "Current password incorrect" },
        { status: 401 },
      );
    }

    // Update fields
    if (newEmail) admin.email = newEmail;
    if (newPassword) admin.password = newPassword;

    await admin.save();

    return NextResponse.json({
      message: "Profile updated successfully",
      email: admin.email,
    });
  } catch (error: any) {
    console.error("Update profile error:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
