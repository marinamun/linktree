// Checks that an email is on this month's list, then returns the audio.
//
// Set these in Netlify → Project configuration → Environment variables:
//   AUDIO_ENERO          the audio's address (an unguessable file name)
//   ALLOW_EMAILS_ENERO   the emails that can listen to January, comma separated
//   ALWAYS_ALLOWED       optional: your own private email(s), which can listen every month
// For February, add AUDIO_FEBRERO and ALLOW_EMAILS_FEBRERO, and so on.

const MONTHS = ["enero", "febrero", "marzo", "abril"];

const list = (value?: string) =>
  (value ?? "")
    .split(",")
    .map((v) => v.trim().toLowerCase())
    .filter(Boolean);

const json = (body: object, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

export default async (req: Request) => {
  if (req.method !== "POST") return json({ ok: false }, 405);

  let month = "";
  let email = "";
  try {
    const body = await req.json();
    month = String(body.month ?? "").toLowerCase();
    email = String(body.email ?? "")
      .trim()
      .toLowerCase();
  } catch {
    return json({ ok: false }, 400);
  }
  if (!MONTHS.includes(month) || !email.includes("@")) {
    return json({ ok: false }, 400);
  }

  const key = month.toUpperCase();
  const audio = process.env[`AUDIO_${key}`];
  if (!audio) return json({ ok: false, closed: true });

  const allowed =
    list(process.env.ALWAYS_ALLOWED).includes(email) ||
    list(process.env[`ALLOW_EMAILS_${key}`]).includes(email);

  return allowed ? json({ ok: true, audio }) : json({ ok: false });
};

export const config = { path: "/api/verify-email" };
