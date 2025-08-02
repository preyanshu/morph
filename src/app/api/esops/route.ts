import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Esop from "@/models/Esop";

export async function POST(req: Request) {
  try {
    await connectDB();
    const data = await req.json();
    const esop = await Esop.create(data);
    return NextResponse.json({ success: true, esop });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
