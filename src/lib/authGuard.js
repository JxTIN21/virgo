import { cookies } from "next/headers";
import { verifyToken } from "@/lib/jwt";

export async function getAuthUser(request = null) {
  // Try cookie first (web)
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("virgo_token")?.value;
    if (token) {
      const decoded = verifyToken(token);
      if (decoded) return decoded;
    }
  } catch {}

  // Try Bearer token (mobile app)
  if (request) {
    const authHeader = request.headers.get("authorization");
    if (authHeader?.startsWith("Bearer ")) {
      const token = authHeader.slice(7);
      const decoded = verifyToken(token);
      if (decoded) return decoded;
    }
  }

  return null;
}

export async function requireAuth(request = null) {
  const user = await getAuthUser(request);
  if (!user) {
    return {
      user: null,
      error: Response.json({ error: "Not authenticated" }, { status: 401 }),
    };
  }
  return { user, error: null };
}

export async function requireAdmin(request = null) {
  const user = await getAuthUser(request);
  if (!user) {
    return {
      user: null,
      error: Response.json({ error: "Not authenticated" }, { status: 401 }),
    };
  }
  if (user.role !== "admin") {
    return {
      user: null,
      error: Response.json({ error: "Access denied" }, { status: 403 }),
    };
  }
  return { user, error: null };
}