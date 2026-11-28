import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms that apply when you book a stay with Villas by Serene, including payments, guest conduct and property rules.",
  alternates: { canonical: "/terms" },
};

export default function TermsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
