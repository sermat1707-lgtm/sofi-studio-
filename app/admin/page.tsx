"use client";
import { useState } from "react";
import type { Lead, Settings } from "@/lib/store";
export default function Admin() {
  const [pass, setPass] = useState("");
  const [data, setData] = useState<(Settings & { leads: Lead[] }) | null>(null);
  const [msg, setMsg] = useState("");
  const headers = () => ({ "x-admin-password": encodeURIComponent(pass) });
  async function load() {
    const r = await fetch("/api/leads", { headers: headers(), cache: "no-store" });
    if (!r.ok) return setMsg("Неверный пароль или не задан ADMIN_PASSWORD");
    const leads: Lead[] = await r.json();
    const s: Settings = await (await fetch("/api/settings", { headers: headers(), cache: "no-store" })).json();
    setData({ ...s, leads }); setMsg("");
  }
  async function save() {
    if (!data) return;
    const prices = Object.fromEntries(data.services.map(s => [s.id, { price: s.price, max: s.max }]));
    const r = await fetch("/api/settings", { method: "PUT", headers: headers(), body: JSON.stringify({ altegio: data.altegio, prices }) });
    setMsg(r.ok ? "Сохранено" : (await r.json()).error);
  }
  const edit = (id: string, key: "price" | "max", v: number) => data && setData({ ...data, services: data.services.map(s => s.id === id ? { ...s, [key]: v } : s) });
  if (!data) return <form className="mx-auto grid max-w-sm gap-3 p-6" onSubmit={e => { e.preventDefault(); load(); }}>
    <h1 className="text-4xl">Вход в админ-панель</h1>
    <input className="field" type="password" aria-label="Пароль" value={pass} onChange={e => setPass(e.target.value)} />
    <button className="btn">Войти</button><p role="status">{msg}</p></form>;
  return <main className="wrap grid gap-6">
    <h1 className="text-4xl">Заявки ({data.leads.length})</h1>
    <button className="btn2" onClick={load}>Обновить (несохранённые цены сбросятся)</button>
    {data.leads.length === 0 && <p>Новых заявок пока нет.</p>}
    {data.leads.map(l => <div key={l.id} className="card text-sm"><b>{l.type}: {l.name}</b><br /><a href={`tel:${l.phone}`}>{l.phone}</a><br />{l.details}<br />{new Date(l.date).toLocaleString("ru-RU")}</div>)}
    <h2 className="text-3xl">Ссылка на виджет Altegio</h2>
    <input className="field" aria-label="Ссылка Altegio" placeholder="https://..." value={data.altegio} onChange={e => setData({ ...data, altegio: e.target.value })} />
    <h2 className="text-3xl">Цены, ₸</h2>
    {data.services.map(s => <div key={s.id} className="flex items-center gap-2 text-sm"><span className="flex-1">{s.name}</span>
      {(["price", "max"] as const).filter(k => s[k] !== undefined).map(k => <input key={k} type="number" min={1} aria-label={`${s.name} ${k}`} className="field !w-24" value={s[k]} onChange={e => edit(s.id, k, +e.target.value)} />)}</div>)}
    <button className="btn" onClick={save}>Сохранить</button><p role="status">{msg}</p>
  </main>;
}
