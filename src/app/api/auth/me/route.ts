import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function GET(req: NextRequest) {
  const accessToken = req.cookies.get("access_token")?.value;
  const refreshToken = req.cookies.get("refresh_token")?.value;

  // If no tokens at all, return 401 without wiping anything
  if (!accessToken && !refreshToken) {
    return NextResponse.json({ user: null }, { status: 401 });
  }

  // Try access token first
  if (accessToken) {
    try {
      // Use setSession to properly validate the access token via admin client
      const { data: sessionData, error: sessionError } =
        await getSupabaseAdmin().auth.setSession({
          access_token: accessToken,
          refresh_token: refreshToken ?? "",
        });

      if (!sessionError && sessionData.user) {
        const { data: profile } = await getSupabaseAdmin()
          .from("profiles")
          .select("name, phone, budget, ownership, looking_for, user_type")
          .eq("id", sessionData.user.id)
          .single();

        const response = NextResponse.json({
          user: {
            id: sessionData.user.id,
            email: sessionData.user.email,
            name: profile?.name || sessionData.user.user_metadata?.name || null,
            user_type: profile?.user_type || null,
          },
        });

        // If setSession rotated tokens, update cookies
        if (sessionData.session) {
          response.cookies.set("access_token", sessionData.session.access_token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60, // 1 hour
          });

          response.cookies.set("refresh_token", sessionData.session.refresh_token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24 * 7, // 7 days
          });
        }

        return response;
      }
    } catch (_) {
      // Access token invalid, fall through to refresh
    }
  }

  // Access token missing or invalid — try refresh token
  if (refreshToken) {
    const { data: refreshData, error: refreshError } =
      await getSupabaseAdmin().auth.refreshSession({
        refresh_token: refreshToken,
      });

    if (!refreshError && refreshData.session && refreshData.user) {
      const { data: profile } = await getSupabaseAdmin()
        .from("profiles")
        .select("name, phone, budget, ownership, looking_for, user_type")
        .eq("id", refreshData.user.id)
        .single();

      const response = NextResponse.json({
        user: {
          id: refreshData.user.id,
          email: refreshData.user.email,
          name: profile?.name || refreshData.user.user_metadata?.name || null,
          user_type: profile?.user_type || null, // ← was missing before!
        },
      });

      // Always update both cookies with the new rotated tokens
      response.cookies.set("access_token", refreshData.session.access_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60, // 1 hour
      });

      response.cookies.set("refresh_token", refreshData.session.refresh_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7, // 7 days
      });

      return response;
    }
  }

  // Both tokens truly invalid — clear cookies and return 401
  const response = NextResponse.json({ user: null }, { status: 401 });
  response.cookies.set("access_token", "", {
    path: "/",
    maxAge: 0,
    httpOnly: true,
  });
  response.cookies.set("refresh_token", "", {
    path: "/",
    maxAge: 0,
    httpOnly: true,
  });
  return response;
}