import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cancellation Policy",
  description:
    "Villas by Serene's cancellation and refund policy for villa bookings: what happens if your plans change.",
  alternates: { canonical: "/cancellation" },
};

export default function CancellationLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
