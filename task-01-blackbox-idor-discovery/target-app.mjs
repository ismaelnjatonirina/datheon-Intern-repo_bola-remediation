import http from "node:http";
import { URL } from "node:url";

const applicationsDB = {
  "DT-2026-001": {
    appId: "DT-2026-001",
    fullName: "John Malick",
    email: "john.n@student-portal.test",
    phone: "+33 6 76 43 01 88",
    track: " Software Development",
    reviewerNotes: "Candidate verified. Background check passed.",
  },
  "DT-2026-002": {
    appId: "DT-2026-002",
    fullName: "Sarah Connor",
    email: "sarah.connor@student-portal.test",
    phone: "+1 555 019 8372",
    track: "Cloud Infrastructure Security",
    reviewerNotes:
      "CONFIDENTIAL: National ID #994821-B verified. Scholarship approved.",
  },
  "DT-2026-003": {
    appId: "DT-2026-003",
    fullName: "Amine Benett",
    email: "amine.benett@student-portal.test",
    phone: "+33 6 42 89 10 22",
    track: "Offensive Red Teaming",
    reviewerNotes: "CONFIDENTIAL: Internal disciplinary flag cleared.",
  },
};

const dashboardHTML = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Student Portal Dashboard</title></head>
<body style="font-family: sans-serif; padding: 2rem;">
  <h1>Student Application Dashboard</h1>
  <div id="profile">Loading profile...</div>
  <script>
    const params = new URLSearchParams(window.location.search);
    const appId = params.get('appId') || 'DT-2026-001';
    fetch('/api/v1/applications?appId=' + encodeURIComponent(appId), {
      headers: { 'Authorization': 'Bearer fake-session-cookie-token' }
    })
    .then(r => r.json())
    .then(data => {
      document.getElementById('profile').innerHTML =
        '<pre>' + JSON.stringify(data, null, 2) + '</pre>';
    });
  </script>
</body>
</html>`;

const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url, "http://localhost:3005");

  if (parsedUrl.pathname === "/dashboard") {
    res.writeHead(200, { "Content-Type": "text/html" });
    return res.end(dashboardHTML);
  }

  if (parsedUrl.pathname === "/api/v1/applications") {
    const appId = parsedUrl.searchParams.get("appId");
    // VULNERABLE: No session/cookie validation and no object-level ownership check
    const record = appId ? applicationsDB[appId] : null;
    if (!record) {
      res.writeHead(404, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ error: "Application not found" }));
    }
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(record, null, 2));
  }

  res.writeHead(302, { Location: "/dashboard?appId=DT-2026-001" });
  res.end();
});

server.listen(3005, () => {
  console.log(
    "Target portal running at http://localhost:3005/dashboard?appId=DT-2026-001",
  );
});
