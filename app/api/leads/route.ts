import { db, isAdmin } from "@/lib/store";
export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  const clean = (v: unknown) => String(v ?? "").trim().slice(0, 300);
  const name = clean(b?.name), phone = clean(b?.phone);
  if (!name || phone.replace(/\D/g, "").length < 10) return Response.json({ error: "Укажите имя и телефон" }, { status: 400 });
  db.leads.unshift({ id: crypto.randomUUID(), date: new Date().toISOString(), type: clean(b?.type), name, phone, details: clean(b?.details) });
  db.leads.length = Math.min(db.leads.length, 500);
  return Response.json({ ok: true });
}
export async function GET(req: Request) {
  return isAdmin(req) ? Response.json(db.leads) : Response.json({ error: "Неверный пароль" }, { status: 401 });
}
