export { default } from "../../podcast-monetization/page";
import { getMessages } from "@/lib/i18n";
import { localizedMetadata } from "@/lib/i18n/seo";

const m = getMessages("es");
export const metadata = localizedMetadata("es", "/podcast-monetization", { title: m["pod.h1"], description: m["pod.sub"] });