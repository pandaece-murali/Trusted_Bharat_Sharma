import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const GHL_API_BASE = "https://services.leadconnectorhq.com";

function splitName(fullName: string): { firstName: string; lastName: string } {
  const parts = fullName.trim().split(/\s+/);
  const firstName = parts[0] || "";
  const lastName = parts.slice(1).join(" ");
  return { firstName, lastName };
}

function normalizePhone(rawPhone: string, rawCountryCode: string, country: string): string {
  const trimmed = rawPhone.trim();
  if (trimmed.startsWith("+")) {
    return "+" + trimmed.slice(1).replace(/\D/g, "");
  }
  const digits = trimmed.replace(/\D/g, "");
  const codeDigits = rawCountryCode.replace(/\D/g, "");
  if (codeDigits) {
    return `+${codeDigits}${digits}`;
  }
  if (country === "India") {
    const localDigits = digits.startsWith("91") && digits.length > 10 ? digits.slice(2) : digits;
    return `+91${localDigits}`;
  }
  return `+${digits}`;
}

async function sendToGhlWebhook(webhookUrl: string, payload: Record<string, unknown>) {
  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`GHL Webhook error (${res.status}): ${text || res.statusText}`);
  }
  return true;
}

async function upsertGhlContact(
  apiKey: string,
  locationId: string,
  lead: {
    firstName: string;
    lastName: string;
    name: string;
    email: string;
    phone: string;
    country: string;
    city: string;
    accountType: string;
    experience: string;
    currentBrokerInfo: string;
    source: string;
  }
) {
  const tags = [
    "kenvoracapital Landing page",
    "Best Forex Broker",
    `Google Ads`,
  ];

  const customFields = [
    { key: "trading_experience", field_value: lead.experience },
    { key: "preferred_account_type", field_value: lead.accountType },
    {
      key: "current_brokers_spread__ib_if_using_any_broker",
      field_value: lead.currentBrokerInfo,
    },
  ].filter((f) => Boolean(f.field_value));

  const res = await fetch(`${GHL_API_BASE}/contacts/upsert`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      Version: "2021-07-28",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      locationId,
      firstName: lead.firstName,
      lastName: lead.lastName,
      name: lead.name,
      email: lead.email !== "N/A" ? lead.email : undefined,
      phone: lead.phone,
      country: lead.country,
      city: lead.city || undefined,
      source: lead.source,
      tags,
      customFields,
    }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`GHL API error (${res.status}): ${text || res.statusText}`);
  }
  return res.json().catch(() => ({}));
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const {
      name,
      countryCode = "+91",
      phone,
      email,
      course,
      mode,
      country = "India",
      city = "",
      experience = "Under 1 year",
      accountType = "0 ECN Spread",
      currentBrokerInfo = "",
      sourceContext,
      pageUrl,
      utm_source,
      utm_medium,
      utm_campaign,
      utm_term,
      gclid,
      fbclid,
    } = data;

    if (!name || !phone) {
      return NextResponse.json(
        { error: "Name and Phone number are required." },
        { status: 400 }
      );
    }

    const { firstName, lastName } = splitName(String(name));
    const normalizedPhone = normalizePhone(String(phone), String(countryCode), String(country));
    const source = sourceContext || "kenvoracapital Forex Broker Page";

    const cleanBrokerInfo = currentBrokerInfo ? String(currentBrokerInfo).trim() : "";

    const lead = {
      id: "LEAD-" + Date.now(),
      firstName,
      lastName,
      first_name: firstName,
      last_name: lastName,
      full_name: String(name).trim(),
      name: String(name).trim(),
      countryCode: String(countryCode).trim(),
      country_code: String(countryCode).trim(),
      phone: normalizedPhone,
      email: email ? String(email).trim() : "N/A",
      course: course || `Broker: ${accountType} Account`,
      mode: mode || `Exp: ${experience}`,
      country: String(country),
      city: city ? String(city).trim() : "",
      experience: String(experience),
      trading_experience: String(experience),
      accountType: String(accountType),
      preferred_account_type: String(accountType),
      currentBrokerInfo: cleanBrokerInfo,
      current_brokers_spread__ib_if_using_any_broker: cleanBrokerInfo,
      source,
      pageUrl: pageUrl || "https://forex.kenvoracapital.com",
      page_url: pageUrl || "https://forex.kenvoracapital.com",
      utm_source: utm_source || "",
      utm_medium: utm_medium || "",
      utm_campaign: utm_campaign || "",
      utm_term: utm_term || "",
      gclid: gclid || "",
      fbclid: fbclid || "",
      tags: ["kenvoracapital", "Best Forex Broker", accountType],
      timestamp: new Date().toISOString(),
      userAgent: request.headers.get("user-agent") || "unknown",
    };

    // 1. Send to GoHighLevel (Webhook and/or Contacts Upsert API v2)
    const ghlWebhookUrl = process.env.GHL_WEBHOOK_URL?.trim();
    const ghlApiKey = process.env.GHL_API_KEY?.trim();
    const ghlLocationId = process.env.GHL_LOCATION_ID?.trim();

    let ghlSynced = false;
    const ghlErrors: string[] = [];

    if (ghlWebhookUrl) {
      try {
        await sendToGhlWebhook(ghlWebhookUrl, lead);
        ghlSynced = true;
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Webhook delivery failed";
        ghlErrors.push(msg);
        console.error("[GHL Webhook]", msg);
      }
    }

    if (ghlApiKey && ghlLocationId) {
      try {
        await upsertGhlContact(ghlApiKey, ghlLocationId, {
          firstName,
          lastName,
          name: lead.name,
          email: lead.email,
          phone: lead.phone,
          country: lead.country,
          city: lead.city,
          accountType: lead.accountType,
          experience: lead.experience,
          currentBrokerInfo: lead.currentBrokerInfo,
          source: lead.source,
        });
        ghlSynced = true;
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Contacts API delivery failed";
        ghlErrors.push(msg);
        console.error("[GHL Contacts API]", msg);
      }
    }

    // 2. Local leads.json fallback (non-blocking on read-only serverless hosts)
    try {
      const leadsFilePath = path.join(process.cwd(), "leads.json");
      let existingLeads: unknown[] = [];

      if (fs.existsSync(leadsFilePath)) {
        const fileContent = fs.readFileSync(leadsFilePath, "utf8");
        existingLeads = JSON.parse(fileContent);
      }

      existingLeads.unshift(lead);
      fs.writeFileSync(leadsFilePath, JSON.stringify(existingLeads, null, 2), "utf8");
    } catch {
      // Ignore filesystem write errors in read-only environments
    }

    if (!ghlWebhookUrl && !(ghlApiKey && ghlLocationId)) {
      console.warn(
        "[GHL] Lead saved locally only. Set GHL_WEBHOOK_URL (or GHL_API_KEY + GHL_LOCATION_ID) in .env.local and restart the server."
      );
    }

    if ((ghlWebhookUrl || (ghlApiKey && ghlLocationId)) && !ghlSynced) {
      return NextResponse.json(
        { error: "Unable to sync lead to CRM right now. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Enquiry submitted successfully! An account specialist will contact you shortly.",
      leadId: lead.id,
      ghlSynced,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      { error: "Internal server error: " + msg },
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
