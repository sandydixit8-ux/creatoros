export { default } from "../../all-in-one-creator-platform/page";
import { getMessages } from "@/lib/i18n";
import { localizedMetadata } from "@/lib/i18n/seo";

const m = getMessages("fr");
export const metadata = localizedMetadata("fr", "/all-in-one-creator-platform", { title: m["aio.h1"], description: m["aio.sub"] });