import { describe, it, expect } from "vitest";
import { GET } from "@/app/api/candidates/[id]/route";

describe("BOLA / IDOR Security Tests - GET /api/candidates/[id]", () => {
  it("reject non authenticated requests with 401 Unauthorized", async () => {
    const req = new Request("http://localhost/api/candidates/cand-101");
    const res = await GET(req, { params: Promise.resolve({ id: "cand-101" }) });

    expect(res.status).toBe(401);
  });

  it("autorize User to read his own resource (cand-101)", async () => {
    const req = new Request("http://localhost/api/candidates/cand-101", {
      headers: { Authorization: "Bearer token-user-A" },
    });
    const res = await GET(req, { params: Promise.resolve({ id: "cand-101" }) });
    const data = await res.json();

    expect(res.status).toBe(200);
    expect(data.id).toBe("cand-101");
    expect(data.ownerEmail).toBe("userA@entreprise.com");
  });

  it("block User A from reading User B's resource (cand-202) with 404", async () => {
    const req = new Request("http://localhost/api/candidates/cand-202", {
      headers: { Authorization: "Bearer token-user-A" },
    });
    const res = await GET(req, { params: Promise.resolve({ id: "cand-202" }) });
    const data = await res.json();

    expect(res.status).toBe(404);
    expect(data).toEqual({ error: "Candidate not found" });
  });
});
