import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Villas by Serene for bookings, group stays and villa partnerships. Call or WhatsApp +91 95943 77736 or email villasbyserene@gmail.com.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
