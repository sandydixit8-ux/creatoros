export { default } from "../../creator-booking/page";
import { getMessages } from "@/lib/i18n";
import { localizedMetadata } from "@/lib/i18n/seo";

const m = getMessages("es");
export const metadata = localizedMetadata("es", "/creator-booking", { title: m["book.h1"], description: m["book.sub"] });