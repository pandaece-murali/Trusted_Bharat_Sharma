import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { name, phone, email, course, mode, country, experience, accountType, sourceContext } = data;

    if (!name || !phone) {
      return NextResponse.json(
        { error: "Name and Phone number are required." },
        { status: 400 }
      );
    }

    const lead = {
      id: "LEAD-" + Date.now(),
      name,
      phone,
      email: email || "N/A",
      course: course || "General",
      mode: mode || "N/A",
      country: country || "India",
      experience: experience || "N/A",
      accountType: accountType || "Standard",
      timestamp: new Date().toISOString(),
      userAgent: request.headers.get("user-agent") || "unknown",
      source: sourceContext || "Google Ads PPC Landing Page",
    };

    // Store in a local leads.json file so leads are never lost
    const leadsFilePath = path.join(process.cwd(), "leads.json");
    let existingLeads: any[] = [];

    try {
      if (fs.existsSync(leadsFilePath)) {
        const fileContent = fs.readFileSync(leadsFilePath, "utf8");
        existingLeads = JSON.parse(fileContent);
      }
    } catch {
      existingLeads = [];
    }

    existingLeads.unshift(lead);
    fs.writeFileSync(leadsFilePath, JSON.stringify(existingLeads, null, 2), "utf8");

    return NextResponse.json({
      success: true,
      message: "Enquiry submitted successfully! A senior mentor will contact you shortly.",
      leadId: lead.id,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: "Internal server error: " + err.message },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const leadsFilePath = path.join(process.cwd(), "leads.json");
    if (!fs.existsSync(leadsFilePath)) {
      return NextResponse.json({ count: 0, leads: [] });
    }
    const fileContent = fs.readFileSync(leadsFilePath, "utf8");
    const leads = JSON.parse(fileContent);
    return NextResponse.json({ count: leads.length, leads });
  } catch {
    return NextResponse.json({ count: 0, leads: [] });
  }
}
