import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Sofi Studio — лазерная эпиляция и косметология в Темиртау", description: "Лазерная эпиляция, коррекция фигуры и аппаратная косметология. Фурманова, 11 и 7-й микрорайон, 9.", icons: "/logo.jpg" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="ru"><body>{children}</body></html>;
}
