export interface SessionUser {
  id: string;
  email: string;
}

export async function getSessionUser(
  request: Request,
): Promise<SessionUser | null> {
  const authHeader = request.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }

  const token = authHeader.replace("Bearer ", "").trim();
  if (token === "token-user-A") {
    return { id: "usr-1", email: "userA@entreprise.com" };
  }
  if (token === "token-user-B") {
    return { id: "usr-2", email: "userB@entreprise.com" };
  }

  return null;
}
