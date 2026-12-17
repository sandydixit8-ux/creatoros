export { default } from "../../all-in-one-creator-platform/page";
import { getMessages } from "@/lib/i18n";
import { localizedMetadata } from "@/lib/i18n/seo";

const m = getMessages("es");
export const metadata = localizedMetadata("es", "/all-in-one-creator-platform", { title: m["aio.h1"], description: m["aio.sub"] });