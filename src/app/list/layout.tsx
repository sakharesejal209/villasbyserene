import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "List Your Villa",
  description:
    "Own a villa near Mumbai or Pune? Partner with Villas by Serene on a revenue-share model. We handle listings, bookings, guests and operations for you.",
  alternates: { canonical: "/list" },
};

export default function ListLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
