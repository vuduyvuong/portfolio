import { NextResponse } from "next/server";
import { portfolioData } from "@/data/portfolio";

interface ContactPayload {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
  website?: string; // Honeypot anti-spam
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Simple in-memory rate limiter (5 requests / 10 minutes per IP)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }
  entry.count += 1;
  return false;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "local";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau vài phút.",
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as ContactPayload;

    // Honeypot triggered -> silently accept without sending
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, mode: "filtered" });
    }

    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const topic = (body.topic ?? "Liên hệ từ Portfolio").trim();
    const message = (body.message ?? "").trim();

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { ok: false, error: "Vui lòng nhập tên hoặc công ty hợp lệ (2–120 ký tự)." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Địa chỉ email không hợp lệ." },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 2000) {
      return NextResponse.json(
        { ok: false, error: "Nội dung lời nhắn cần từ 10 đến 2000 ký tự." },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.CONTACT_TO_EMAIL || portfolioData.personal.email;

    if (resendApiKey) {
      const html = `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; color: #18181b;">
          <h2 style="font-size: 18px; margin-bottom: 16px; border-bottom: 1px solid #e4e4e7; padding-bottom: 12px;">
            Lời nhắn mới từ Portfolio — ${escapeHtml(topic)}
          </h2>
          <p style="margin: 6px 0; font-size: 14px;"><strong>Người gửi:</strong> ${escapeHtml(name)}</p>
          <p style="margin: 6px 0; font-size: 14px;"><strong>Email phản hồi:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
          <p style="margin: 6px 0; font-size: 14px;"><strong>Chủ đề:</strong> ${escapeHtml(topic)}</p>
          <div style="margin-top: 16px; padding: 16px; background: #fafafa; border: 1px solid #e4e4e7; border-radius: 8px; white-space: pre-wrap; font-size: 14px; line-height: 1.6;">
            ${escapeHtml(message)}
          </div>
          <p style="margin-top: 16px; font-size: 12px; color: #71717a;">
            Gửi từ biểu mẫu liên hệ trên Portfolio của ${escapeHtml(portfolioData.personal.name)}.
          </p>
        </div>
      `;

      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>",
          to: [recipient],
          reply_to: email,
          subject: `[Portfolio] ${topic} — ${name}`,
          html,
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        console.error("Resend API error:", errText);
        return NextResponse.json(
          {
            ok: false,
            error: "Hệ thống gửi email tạm thời gặp sự cố. Bạn có thể gửi trực tiếp qua Gmail bên dưới.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, mode: "email" });
    }

    // Fallback when RESEND_API_KEY is not yet configured: log cleanly on server and notify client
    console.info("[Portfolio Contact Message]", {
      timestamp: new Date().toISOString(),
      name,
      email,
      topic,
      message,
    });

    return NextResponse.json({
      ok: true,
      mode: "logged",
      message: "Đã ghi nhận lời nhắn.",
    });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { ok: false, error: "Không thể xử lý yêu cầu. Vui lòng thử lại." },
      { status: 500 }
    );
  }
}
