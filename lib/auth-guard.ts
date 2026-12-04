import { NextResponse } from "next/server";
import { getSessionUser, SessionUser } from "@/lib/auth";

export type AuthResult =
  | { authorized: true; user: SessionUser }
  | { authorized: false; response: NextResponse };

export async function requireAuth(request: Request): Promise<AuthResult> {
  const user = await getSessionUser(request);

  if (!user || !user.email) {
    return {
      authorized: false,
      response: NextResponse.json(
        { error: "Unauthorized: Valid session required" },
        { status: 401 },
      ),
    };
  }

  return { authorized: true, user };
}
