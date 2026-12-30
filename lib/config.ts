/** Вставьте сюда ссылку на виджет Altegio (или сделайте это в /admin). */
export const ALTEGIO_URL = "";
export const PHONE = "+7 700 888-64-00";
export const WHATSAPP = "77008886400";
export const INSTAGRAM = "sofi_studio_tmr";
export const HOURS = "Часы работы уточняйте в WhatsApp"; // замените на график студии
export const BRANCHES = ["ул. Фурманова, 11", "7-й микрорайон, 9"];
export const wa = (t: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
export const money = (n: number) => n.toLocaleString("ru-RU") + " ₸";
