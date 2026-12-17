export { default } from "../../pricing/page";
import { getMessages } from "@/lib/i18n";
import { localizedMetadata } from "@/lib/i18n/seo";

const m = getMessages("es");
export const metadata = localizedMetadata("es", "/pricing", { title: m["pricing.h1"], description: m["pricing.sub"] });