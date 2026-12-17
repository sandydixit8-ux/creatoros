export { default } from "../../sell-digital-products/page";
import { getMessages } from "@/lib/i18n";
import { localizedMetadata } from "@/lib/i18n/seo";

const m = getMessages("es");
export const metadata = localizedMetadata("es", "/sell-digital-products", { title: m["sell.h1"], description: m["sell.sub"] });