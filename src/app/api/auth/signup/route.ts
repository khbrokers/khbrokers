import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { addToMailchimp } from "@/lib/mailchimp";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const {
      name,
      email,
      phone,
      password,
      budget,
      ownership,
      lookingFor,
      utm_source,
      utm_medium,
      utm_campaign,
      utm_content,
      utm_term,
      gclid,
      utm_adgroup,
      utm_device,
      utm_loc_physical,
      signup_page,
      user_type,
    } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Name, email, and password are required" },
        { status: 400 }
      );
    }

    // 1. CREATE USER via admin
    const { data: authData, error: authError } =
      await getSupabaseAdmin().auth.admin.createUser({
        email,
        password,
        user_metadata: { name },
        email_confirm: false,
      });

    // 2. HANDLE AUTH ERROR
    if (authError) {
      const msg = authError.message?.toLowerCase() || "";
      if (msg.includes("already") || msg.includes("registered") || msg.includes("exists")) {
        return NextResponse.json(
          { error: "Account already exists. Please sign in.", code: "ACCOUNT_EXISTS" },
          { status: 409 }
        );
      }
      return NextResponse.json({ error: authError.message }, { status: 400 });
    }

    if (!authData?.user) {
      return NextResponse.json(
        { error: "Signup failed. Please try again." },
        { status: 500 }
      );
    }

    // 3. DETECT DUPLICATE
    if (authData.user.identities && authData.user.identities.length === 0) {
      return NextResponse.json(
        { error: "Account already exists. Please sign in.", code: "ACCOUNT_EXISTS" },
        { status: 409 }
      );
    }

    const userId = authData.user.id;

    // 4. CREATE PROFILE (with retry — admin.createUser needs a moment to commit)
    let profileError = null;
    for (let attempt = 1; attempt <= 3; attempt++) {
      const { error } = await getSupabaseAdmin()
        .from("profiles")
        .insert({
          id: userId,
          name,
          email,
          phone: phone || null,
          budget: budget || null,
          ownership: ownership || null,
          looking_for: lookingFor || null,
          user_type: user_type || null,
        });

      profileError = error;
      if (!error) break;
      if (attempt < 3) await new Promise((r) => setTimeout(r, 500));
    }

    if (profileError) {
      console.error("PROFILE INSERT FAILED:", profileError);
      if (profileError.code === "23505") {
        return NextResponse.json(
          { error: "Account already exists. Please sign in.", code: "ACCOUNT_EXISTS" },
          { status: 409 }
        );
      }
      return NextResponse.json(
        { error: "Profile creation failed", debug: profileError },
        { status: 500 }
      );
    }

    // 5. GENERATE OTP for the existing user
    const { data: otpData, error: otpError } =
      await getSupabaseAdmin().auth.admin.generateLink({
        type: "signup",
        email,
        password,
      });

    // 6. SEND OTP via Resend
    if (!otpError && otpData?.properties?.email_otp) {
      await resend.emails.send({
        from: "KH Brokers <noreply@khbrokers.com>",
        to: email,
        subject: "Your KH Brokers verification code",
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px;">
            <img src="https://khbrokers.com/assets/brand_assets/logo.png" alt="KH Brokers" style="height: 40px; margin-bottom: 32px;" />
            <h2 style="font-size: 22px; font-weight: 600; color: #18181b; margin-bottom: 8px;">Verify your email</h2>
            <p style="font-size: 15px; color: #71717a; margin-bottom: 32px;">
              Hi ${name.split(" ")[0]}, use the code below to verify your KH Brokers account.
            </p>
            <div style="background: #f4f4f5; border-radius: 16px; padding: 32px; text-align: center; margin-bottom: 32px;">
              <p style="font-size: 13px; font-weight: 600; color: #71717a; text-transform: uppercase; letter-spacing: 0.1em; margin: 0 0 12px 0;">Verification Code</p>
              <p style="font-size: 40px; font-weight: 700; color: #8C52FF; letter-spacing: 0.2em; margin: 0;">${otpData.properties.email_otp}</p>
            </div>
            <p style="font-size: 14px; color: #71717a; margin-bottom: 8px;">This code expires in <strong>1 hour</strong>. Do not share it with anyone.</p>
            <p style="font-size: 14px; color: #71717a;">If you didn't create a KH Brokers account, you can safely ignore this email.</p>
            <div style="margin-top: 40px; padding-top: 24px; border-top: 1px solid #e4e4e7;">
              <p style="font-size: 13px; color: #a1a1aa; margin: 0;">KH Brokers · <a href="https://khbrokers.com" style="color: #8C52FF; text-decoration: none;">khbrokers.com</a></p>
            </div>
          </div>
        `,
      });
    } else {
      console.error("OTP generation failed:", otpError);
    }

    // 7. MAILCHIMP
    try {
      const mailchimpResult = await addToMailchimp({
        email, name, phone, budget, ownership, lookingFor,
        utm_source, utm_medium, utm_campaign, utm_content,
        utm_term, gclid, utm_adgroup, utm_device,
        utm_loc_physical, signup_page,
      });
      console.log("✅ Mailchimp result:", mailchimpResult);
    } catch (err) {
      console.error("❌ Mailchimp failed:", err);
    }

    // 8. SUCCESS
    return NextResponse.json(
      { message: "Account created. Please check your email to confirm.", userId },
      { status: 201 }
    );
  } catch (err) {
    console.error("SIGNUP ERROR:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}