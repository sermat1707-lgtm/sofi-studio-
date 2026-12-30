import { timingSafeEqual } from "crypto";
import { ALTEGIO_URL } from "./config";
import { SERVICES, Service } from "./services";
export type Lead = { id: string; date: string; type: string; name: string; phone: string; details: string };
export type Settings = { altegio: string; services: Service[] };
// Память процесса: после перезапуска сервера данные сбрасываются.
const g = globalThis as unknown as { sofi?: { leads: Lead[]; settings: Settings } };
export const db = (g.sofi ??= { leads: [], settings: { altegio: ALTEGIO_URL, services: SERVICES.map(s => ({ ...s })) } });
export function isAdmin(req: Request) {
  const real = Buffer.from(process.env.ADMIN_PASSWORD ?? "");
  const got = Buffer.from(decodeURIComponent(req.headers.get("x-admin-password") ?? ""));
  return real.length > 0 && real.length === got.length && timingSafeEqual(real, got);
}
