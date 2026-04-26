import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import dbConnect from "./mongodb";
import Admin from "@/models/Admin";

export async function verifyAuth(request: Request) {
  let token;

  const authHeader = request.headers.get("authorization");

  if (authHeader && authHeader.startsWith("Bearer")) {
    try {
      token = authHeader.split(" ")[1];
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || "secret",
      ) as any;

      await dbConnect();
      const admin = await Admin.findById(decoded.id).select("-password");

      return admin;
    } catch (error) {
      return null;
    }
  }

  return null;
}

export function unauthorizedResponse() {
  return NextResponse.json({ message: "Not authorized" }, { status: 401 });
}
