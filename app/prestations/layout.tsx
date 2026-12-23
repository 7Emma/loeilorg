import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Nos prestations",
    template: "%s | L’Œil Org Cotonou",
  },
  description:
    "Découvrez toutes les prestations de L’Œil Org à Cotonou : maquillage, mariée, manucure, pédicure, coiffure, soins du visage et du corps, mariages, dots traditionnelles et scénographie.",
};

export default function PrestationsLayout({
  children,
}: LayoutProps<"/prestations">) {
  return children;
}
