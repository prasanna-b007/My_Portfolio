/* Contact form endpoint (Vercel serverless function): POST /api/send
   The EmailJS keys live only in Vercel > Project > Settings > Environment Variables:
     EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY  (required)
     EMAILJS_PRIVATE_KEY                                          (optional, extra protection)
   They never reach the browser. EmailJS must allow server-side requests:
   Account > Security > API Settings > "Hybrid" (untick "Require Private Key" if you don't set one). */

const TOPICS = ["Internship", "Freelance project", "Collaboration", "Message"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Best-effort limit per visitor: 3 messages per 10 minutes (kept in memory, so it resets when the function restarts)
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;
const hits = new Map();
const tooMany = (ip) => {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  recent.push(now);
  hits.set(ip, recent);
  return false;
};

const clean = (v, max) => String(v ?? "").trim().slice(0, max);

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Use POST." });
  }

  // Only accept requests from this site itself (stops other sites from using the endpoint)
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  const origin = req.headers.origin || "";
  try {
    if (!origin || new URL(origin).host !== host) return res.status(403).json({ error: "Not allowed." });
  } catch {
    return res.status(403).json({ error: "Not allowed." });
  }

  const { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY, EMAILJS_PRIVATE_KEY } = process.env;
  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
    return res.status(500).json({ error: "Email is not set up on the server yet." });
  }

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  if (body.website) return res.status(200).json({ ok: true }); // hidden field only bots fill in: pretend it worked

  const name = clean(body.name, 80);
  const email = clean(body.email, 120);
  const message = clean(body.message, 4000);
  const topic = TOPICS.includes(body.topic) ? body.topic : "Message";
  if (name.length < 2 || !EMAIL_RE.test(email) || message.length < 10) {
    return res.status(400).json({ error: "Please check your name, email and message." });
  }

  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  if (tooMany(ip)) return res.status(429).json({ error: "Too many messages. Please try again in a few minutes." });

  try {
    const r = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: EMAILJS_SERVICE_ID,
        template_id: EMAILJS_TEMPLATE_ID,
        user_id: EMAILJS_PUBLIC_KEY,
        ...(EMAILJS_PRIVATE_KEY ? { accessToken: EMAILJS_PRIVATE_KEY } : {}),
        template_params: {
          title: `${topic} - from ${name}`,
          name,
          email,
          message,
          time: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }),
        },
      }),
    });
    if (!r.ok) {
      console.error("EmailJS error", r.status, await r.text());
      return res.status(502).json({ error: "The mail service refused the message." });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("EmailJS request failed", err);
    return res.status(502).json({ error: "Could not reach the mail service." });
  }
};
