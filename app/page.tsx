import Site from "@/components/Site";
import { db } from "@/lib/store";
export const dynamic = "force-dynamic";
export default function Page() { return <Site {...db.settings} />; }
