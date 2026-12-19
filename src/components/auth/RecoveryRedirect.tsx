"use client";

import { useEffect } from "react";

export function RecoveryRedirect() {
  useEffect(() => {
    const hash = window.location.hash;
    if (
      hash &&
      hash.includes("access_token") &&
      hash.includes("refresh_token") &&
      hash.includes("type=recovery") // ✅ only redirect for recovery flow
    ) {
      window.location.href = `/reset-password/update${hash}`;
    }
  }, []);

  return null;
}