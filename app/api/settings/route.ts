import { db, isAdmin } from "@/lib/store";
export async function PUT(req: Request) {
  if (!isAdmin(req)) return Response.json({ error: "Неверный пароль" }, { status: 401 });
  const b = await req.json();
  const altegio = String(b.altegio ?? "").trim();
  if (altegio && !altegio.startsWith("https://")) return Response.json({ error: "Ссылка должна начинаться с https://" }, { status: 400 });
  db.settings.altegio = altegio;
  const prices: Record<string, { price?: number; max?: number }> = b.prices ?? {};
  for (const s of db.settings.services) {
    const p = prices[s.id];
    if (!p) continue;
    if (Number(p.price) > 0) { if (p.price !== s.price) s.demo = false; s.price = Number(p.price); }
    if (s.max && Number(p.max) > 0) s.max = Number(p.max);
  }
  return Response.json({ ok: true });
}
export async function GET(req: Request) {
  return isAdmin(req) ? Response.json(db.settings) : Response.json({ error: "Неверный пароль" }, { status: 401 });
}
