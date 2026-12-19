import { createClient, SupabaseClient } from "@supabase/supabase-js";

let _supabase: SupabaseClient | null = null;
let _supabaseAdmin: SupabaseClient | null = null;

/** Client for browser / client components (uses anon key) */
export function getSupabase() {
  const isBrowser = typeof window !== "undefined";

  // Use singleton in browser only
  if (isBrowser && _supabase) return _supabase;

  const client = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      auth: {
        persistSession: isBrowser,
        autoRefreshToken: isBrowser,
        detectSessionInUrl: isBrowser,
        storageKey: "khbrokers-auth",
        ...(isBrowser && {
          storage: {
            getItem: (key) => window.localStorage.getItem(key),
            setItem: (key, value) => {
              window.localStorage.setItem(key, value);

              const expires = new Date();
              expires.setDate(expires.getDate() + 7);

              document.cookie = `${key}=${encodeURIComponent(
                value
              )}; expires=${expires.toUTCString()}; path=/; SameSite=Lax`;
            },
            removeItem: (key) => {
              window.localStorage.removeItem(key);
              document.cookie = `${key}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
            },
          },
        }),
      },
    }
  );

  if (isBrowser) _supabase = client;

  return client;
}

/** Server-only client with service role (bypasses RLS) — use only in API routes */
export function getSupabaseAdmin() {
  // ── TEMPORARY DIAGNOSTIC — remove once confirmed working ──
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  console.log("🔑 SERVICE KEY EXISTS:", !!key);
  console.log("🔑 SERVICE KEY LENGTH:", key?.length);
  console.log("🔑 SERVICE KEY PREFIX:", key?.slice(0, 12));
  try {
    const payload = JSON.parse(
      Buffer.from(key!.split(".")[1], "base64").toString()
    );
    console.log("🔑 SERVICE KEY ROLE:", payload.role);
    console.log("🔑 SERVICE KEY REF:", payload.ref);
  } catch {
    console.log("🔑 COULD NOT DECODE KEY — not a JWT (new sb_secret_ format?)");
  }
  console.log("🔑 SUPABASE URL:", process.env.NEXT_PUBLIC_SUPABASE_URL);
  // ── END DIAGNOSTIC ──

  if (!_supabaseAdmin) {
    _supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      {
        auth: {
          persistSession: false, // server should never persist
          autoRefreshToken: false,
        },
      }
    );
  }
  return _supabaseAdmin;
}