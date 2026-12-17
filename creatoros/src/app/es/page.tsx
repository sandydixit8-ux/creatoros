export { default } from "../page";
import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/i18n/seo";

export const metadata: Metadata = localizedMetadata("es", "/", {
  title: "CreatorOS — Plataforma todo en uno para creadores",
  description:
    "CreatorOS es la plataforma todo en uno para creadores: página de perfil, tienda digital, cursos, reservas, analíticas y un coach de crecimiento IA. Creada para creadores del Reino Unido y EE. UU.",
  ogTitle: "CreatorOS — Crea. Crece. Vende. Automatiza.",
});
