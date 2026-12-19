"use client";

import { useAuthRefresh } from "../hooks/useAuthRefresh";

export function AuthRefreshProvider() {
  useAuthRefresh();
  return null;
}