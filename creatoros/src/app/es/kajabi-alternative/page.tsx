export { default } from "../../kajabi-alternative/page";
import { getMessages } from "@/lib/i18n";
import { localizedMetadata } from "@/lib/i18n/seo";

const m = getMessages("es");
export const metadata = localizedMetadata("es", "/kajabi-alternative", { title: m["kajabi.h1"], description: m["kajabi.sub"] });