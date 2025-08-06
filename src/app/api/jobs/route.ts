import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma"; 

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      title,
      description,
      location,
      salary,
      employment,
      type,
    } = body;

    const job = await prisma.job.create({
      data: {
        title,
        description,
        location,
        salary,
        employment,
        type,
      },
    });

    return NextResponse.json({ success: true, job });
  } catch (error) {
    console.error("Job creation failed:", error);
    return NextResponse.json({ success: false, error: "Failed to create job" }, { status: 500 });
  }
}
