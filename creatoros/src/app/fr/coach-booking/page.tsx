export { default } from "../../coach-booking/page";
import { getMessages } from "@/lib/i18n";
import { localizedMetadata } from "@/lib/i18n/seo";

const m = getMessages("fr");
export const metadata = localizedMetadata("fr", "/coach-booking", { title: m["coach.h1"], description: m["coach.sub"] });