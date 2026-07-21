import { cookies } from "next/headers";

// Admin authentication. The password can be overridden with the
// ADMIN_PASSWORD env var; the cookie token is derived from it.
export const ADMIN_COOKIE = "pcn_admin";

export function adminPassword() {
  return process.env.ADMIN_PASSWORD || "proclub2026";
}
export function adminToken() {
  return Buffer.from(`pcn:${adminPassword()}`).toString("base64");
}

export async function isAuthed() {
  const jar = await cookies();
  return jar.get(ADMIN_COOKIE)?.value === adminToken();
}
