// hooks/useAuthRefresh.ts
import { useEffect } from "react";

export function useAuthRefresh() {
  useEffect(() => {
    // Refresh every 50 minutes (before the 1hr access token expires)
    const interval = setInterval(async () => {
      await fetch("/api/auth/me", {
        method: "GET",
        credentials: "include",
      });
    }, 50 * 60 * 1000); // 50 minutes

    return () => clearInterval(interval);
  }, []);
}