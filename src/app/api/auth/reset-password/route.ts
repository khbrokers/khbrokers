import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const { email, redirect } = await req.json();

    if (!email) {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      );
    }

    const origin = req.headers.get("origin") || process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

    const updateUrl = redirect && typeof redirect === "string" && redirect.startsWith("/") && redirect !== "/"
      ? `${origin}/reset-password/update?redirect=${encodeURIComponent(redirect)}`
      : `${origin}/reset-password/update`;

    // Generate reset link via Supabase Admin
    const { data, error } = await getSupabaseAdmin().auth.admin.generateLink({
      type: "recovery",
      email,
      options: {
        redirectTo: updateUrl,
      },
    });

    if (error || !data?.properties?.action_link) {
      console.error("Generate link error:", error);
      // Return success even if user not found (security best practice)
      return NextResponse.json({ success: true });
    }

    // Send email via Resend
    const { error: resendError } = await resend.emails.send({
      from: "KH Brokers <noreply@khbrokers.com>",
      to: email,
      subject: "Reset your KH Brokers password",
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px;">
          <img src="https://khbrokers.com/assets/brand_assets/logo.png" alt="KH Brokers" style="height: 48px; margin-bottom: 32px;" />
          <h2 style="color: #18181b; font-size: 24px; margin-bottom: 16px;">Reset your password</h2>
          <p style="color: #52525b; font-size: 16px; margin-bottom: 32px;">
            Click the button below to reset your password. This link expires in 1 hour.
          </p>
          <a href="${data.properties.action_link}" 
             style="background: #8C52FF; color: white; padding: 14px 28px; 
                    border-radius: 8px; text-decoration: none; display: inline-block;
                    font-size: 16px; font-weight: 500;">
            Reset Password
          </a>
          <p style="color: #a1a1aa; font-size: 14px; margin-top: 32px;">
            If you didn't request this, you can safely ignore this email.
          </p>
        </div>
      `,
    });

    if (resendError) {
      console.error("Resend error:", resendError);
      return NextResponse.json(
        { error: "Failed to send email" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("RESET PASSWORD ERROR:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}





// import { NextRequest, NextResponse } from "next/server";
// import { getSupabaseAdmin } from "@/lib/supabase";

// export async function POST(req: NextRequest) {
//   try {
//     const { email, redirect } = await req.json();

//     if (!email) {
//       return NextResponse.json(
//         { error: "Email is required" },
//         { status: 400 }
//       );
//     }

//     const origin = req.headers.get("origin") || process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

//     const updateUrl = redirect && typeof redirect === "string" && redirect.startsWith("/") && redirect !== "/"
//       ? `${origin}/reset-password/update?redirect=${encodeURIComponent(redirect)}`
//       : `${origin}/reset-password/update`;

//     const admin = getSupabaseAdmin();

//     const { error } = await admin.auth.resetPasswordForEmail(email, {
//       redirectTo: updateUrl,
//     });

//     if (error) {
//       return NextResponse.json(
//         { error: error.message },
//         { status: 400 }
//       );
//     }

//     return NextResponse.json({ success: true });
//   } catch {
//     return NextResponse.json(
//       { error: "Internal server error" },
//       { status: 500 }
//     );
//   }
// }
