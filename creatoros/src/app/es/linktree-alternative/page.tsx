export { default } from "../../linktree-alternative/page";
import { getMessages } from "@/lib/i18n";
import { localizedMetadata } from "@/lib/i18n/seo";

const m = getMessages("es");
export const metadata = localizedMetadata("es", "/linktree-alternative", { title: m["link.h1"], description: m["link.sub"] });