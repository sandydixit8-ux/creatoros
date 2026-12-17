import { Facebook, Youtube, Linkedin, Instagram } from "lucide-react";

// Shared social links. Kept data-only (no client hooks) so the root layout's
// server-rendered JSON-LD and the client footer use the same source of truth.
export const SOCIALS = [
  { href: "https://www.facebook.com/1299369053270317", label: "Facebook", icon: Facebook },
  { href: "https://www.youtube.com/channel/UCmOSwrdJWBbO3ILEZU0Jj1Q", label: "YouTube", icon: Youtube },
  { href: "https://www.linkedin.com/company/creatoros-os", label: "LinkedIn", icon: Linkedin },
  { href: "https://www.instagram.com/creatoros005/", label: "Instagram", icon: Instagram },
];
