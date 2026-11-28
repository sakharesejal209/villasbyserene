import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "How Villas by Serene began and how we run handpicked private villas in partnership with their owners, so every stay feels personal and effortless.",
  alternates: { canonical: "/our-story" },
};

export default function OurStoryLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
