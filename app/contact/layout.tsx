import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Siège à Cotonou",
  description:
    "Contactez L’Œil Org à Gbèdjromèdé (à côté de l’immeuble APSONIC, Cotonou) par téléphone, WhatsApp ou e-mail pour vos soins beauté et projets événementiels.",
};

export default function ContactLayout({
  children,
}: LayoutProps<"/contact">) {
  return children;
}
