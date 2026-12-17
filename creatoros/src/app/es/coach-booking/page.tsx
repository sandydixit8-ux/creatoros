export { default } from "../../coach-booking/page";
import { getMessages } from "@/lib/i18n";
import { localizedMetadata } from "@/lib/i18n/seo";

const m = getMessages("es");
export const metadata = localizedMetadata("es", "/coach-booking", { title: m["coach.h1"], description: m["coach.sub"] });