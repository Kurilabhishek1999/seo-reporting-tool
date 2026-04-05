import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import dbConnect from "@/lib/db";
import Report from "@/models/Report";
import Project from "@/models/Project";

export async function GET(request: Request, { params }: { params: { reportId: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await dbConnect();
    // Register Project model before populate
    await Project.init();
    const report = await Report.findById(params.reportId).populate('projectId');
    if (!report) return NextResponse.json({ error: "Not found" }, { status: 404 });

    return NextResponse.json(report);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: { params: { reportId: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await request.json();
    await dbConnect();

    const report = await Report.findById(params.reportId);
    if (!report) return NextResponse.json({ error: "Not found" }, { status: 404 });

    report.data = body.data;
    report.status = body.status || report.status;
    await report.save();

    return NextResponse.json(report);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
