import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prendre rendez-vous",
  description:
    "Réservez votre créneau à l’institut de beauté L’Œil Org à Gbèdjromèdé ou planifiez un rendez-vous conseil pour votre mariage, dot ou grand événement à Cotonou.",
};

export default function ReservationLayout({
  children,
}: LayoutProps<"/reservation">) {
  return children;
}
