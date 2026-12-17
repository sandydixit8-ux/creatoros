export { default } from "../../etsy-fee-calculator/page";
import { getMessages } from "@/lib/i18n";
import { localizedMetadata } from "@/lib/i18n/seo";

const m = getMessages("es");
export const metadata = localizedMetadata("es", "/etsy-fee-calculator", { title: m["etsy.h1"], description: m["etsy.sub"] });