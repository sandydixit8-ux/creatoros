export { default } from "../page";
import type { Metadata } from "next";
import { localizedMetadata } from "@/lib/i18n/seo";

export const metadata: Metadata = localizedMetadata("fr", "/", {
  title: "CreatorOS — Plateforme tout-en-un pour créateurs",
  description:
    "CreatorOS est la plateforme tout-en-un pour créateurs : page de profil, boutique numérique, cours, réservations, analytiques et un coach de stratégie IA. Conçue pour les créateurs du Royaume-Uni et des États-Unis.",
  ogTitle: "CreatorOS — Créez. Développez. Vendez. Automatisez.",
});
