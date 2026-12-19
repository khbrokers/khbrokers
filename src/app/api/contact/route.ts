import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const { name, email, phone, interest, message } = await req.json();

    if (!name || !email || !interest) {
      return NextResponse.json(
        { error: "Name, email, and interest are required" },
        { status: 400 }
      );
    }

    const { error } = await resend.emails.send({
      from: "KH Brokers Contact <noreply@khbrokers.com>",
      to: "acquire@khbrokers.com",
      replyTo: email,
      subject: `New Contact: ${interest} — ${name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px; color: #18181b;">
          
          <div style="margin-bottom: 32px;">
            <img src="https://khbrokers.com/assets/brand_assets/logo.png" alt="KH Brokers" style="height: 40px;" />
          </div>

          <h2 style="font-size: 22px; font-weight: 600; margin-bottom: 8px; color: #18181b;">
            New Contact Form Submission
          </h2>
          <p style="font-size: 14px; color: #71717a; margin-bottom: 32px;">
            Someone submitted the contact form on khbrokers.com
          </p>

          <div style="background: #f4f4f5; border-radius: 16px; padding: 24px; margin-bottom: 24px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr style="border-bottom: 1px solid #e4e4e7;">
                <td style="padding: 12px 0; font-size: 13px; font-weight: 600; color: #71717a; width: 140px; text-transform: uppercase; letter-spacing: 0.05em;">Name</td>
                <td style="padding: 12px 0; font-size: 15px; color: #18181b; font-weight: 500;">${name}</td>
              </tr>
              <tr style="border-bottom: 1px solid #e4e4e7;">
                <td style="padding: 12px 0; font-size: 13px; font-weight: 600; color: #71717a; text-transform: uppercase; letter-spacing: 0.05em;">Email</td>
                <td style="padding: 12px 0; font-size: 15px; color: #8C52FF; font-weight: 500;">
                  <a href="mailto:${email}" style="color: #8C52FF; text-decoration: none;">${email}</a>
                </td>
              </tr>
              <tr style="border-bottom: 1px solid #e4e4e7;">
                <td style="padding: 12px 0; font-size: 13px; font-weight: 600; color: #71717a; text-transform: uppercase; letter-spacing: 0.05em;">Phone</td>
                <td style="padding: 12px 0; font-size: 15px; color: #18181b; font-weight: 500;">${phone || "Not provided"}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; font-size: 13px; font-weight: 600; color: #71717a; text-transform: uppercase; letter-spacing: 0.05em;">Interested in</td>
                <td style="padding: 12px 0;">
                  <span style="display: inline-block; background: #8C52FF20; color: #8C52FF; font-size: 13px; font-weight: 600; padding: 4px 12px; border-radius: 100px;">
                    ${interest}
                  </span>
                </td>
              </tr>
            </table>
          </div>

          ${message ? `
          <div style="background: #f4f4f5; border-radius: 16px; padding: 24px; margin-bottom: 24px;">
            <p style="font-size: 13px; font-weight: 600; color: #71717a; text-transform: uppercase; letter-spacing: 0.05em; margin: 0 0 12px 0;">Message</p>
            <p style="font-size: 15px; color: #18181b; line-height: 1.6; margin: 0; white-space: pre-wrap;">${message}</p>
          </div>
          ` : ""}

          <div style="margin-top: 32px; padding-top: 24px; border-top: 1px solid #e4e4e7;">
            <a
              href="mailto:${email}"
              style="display: inline-block; background: #a36af6; color: white; font-size: 15px; font-weight: 500; padding: 12px 28px; border-radius: 100px; text-decoration: none;"
            >
              Reply to ${name}
            </a>
          </div>

          <p style="margin-top: 32px; font-size: 13px; color: #a1a1aa;">
            This message was sent via the contact form at khbrokers.com
          </p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Failed to send message. Please try again." },
        { status: 500 }
      );
    }

    // Send confirmation email to the user
    await resend.emails.send({
      from: "KH Brokers <noreply@khbrokers.com>",
      to: email,
      subject: "We received your message — KH Brokers",
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px; color: #18181b;">
          
          <div style="margin-bottom: 32px;">
            <img src="https://khbrokers.com/assets/brand_assets/logo.png" alt="KH Brokers" style="height: 40px;" />
          </div>

          <h2 style="font-size: 22px; font-weight: 600; margin-bottom: 8px; color: #18181b;">
            Thanks for reaching out, ${name.split(" ")[0]}!
          </h2>
          <p style="font-size: 15px; color: #71717a; line-height: 1.6; margin-bottom: 32px;">
            We've received your message and will get back to you within 24 hours.
          </p>

          <div style="background: #f4f4f5; border-radius: 16px; padding: 24px; margin-bottom: 32px;">
            <p style="font-size: 13px; font-weight: 600; color: #71717a; text-transform: uppercase; letter-spacing: 0.05em; margin: 0 0 8px 0;">Your enquiry</p>
            <span style="display: inline-block; background: #8C52FF20; color: #8C52FF; font-size: 13px; font-weight: 600; padding: 4px 12px; border-radius: 100px;">
              ${interest}
            </span>
            ${message ? `<p style="font-size: 14px; color: #52525b; margin: 12px 0 0 0; line-height: 1.6;">${message}</p>` : ""}
          </div>

          <p style="font-size: 15px; color: #18181b; line-height: 1.6;">
            In the meantime, feel free to reply to this email if you have anything to add.
          </p>

          <p style="margin-top: 32px; font-size: 15px; color: #18181b;">
            Best regards,<br />
            <strong>The KH Brokers Team</strong>
          </p>

          <div style="margin-top: 40px; padding-top: 24px; border-top: 1px solid #e4e4e7;">
            <p style="font-size: 13px; color: #a1a1aa; margin: 0;">
              KH Brokers · <a href="https://khbrokers.com" style="color: #8C52FF; text-decoration: none;">khbrokers.com</a>
            </p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("CONTACT FORM ERROR:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
