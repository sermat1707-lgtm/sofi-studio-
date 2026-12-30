"use client";
import { useState } from "react";
export default function LeadForm({ type, details, cta }: { type: string; details: string; cta: string }) {
  const [state, set] = useState("");
  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    set("Отправляем…");
    try {
      const r = await fetch("/api/leads", { method: "POST", body: JSON.stringify({ ...data, type, details }) });
      if (!r.ok) return set((await r.json()).error);
      form.reset(); set("Заявка принята. Мы свяжемся с вами.");
    } catch { set("Не отправилось. Напишите нам в WhatsApp."); }
  }
  return <form onSubmit={send} className="grid gap-3">
    <input className="field" name="name" placeholder="Ваше имя" aria-label="Имя" required />
    <input className="field" name="phone" type="tel" placeholder="+7 ___ ___-__-__" aria-label="Телефон" required />
    <button className="btn">{cta}</button>
    <p role="status" className="text-sm">{state}</p>
  </form>;
}
