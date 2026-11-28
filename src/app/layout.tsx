// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import "./globals.css";
// import { Montserrat, EB_Garamond } from "next/font/google";
// import ClientProviders from "./components/client-providers/ClientProviders";
// import { Metadata } from "next";
// import { propertiesService } from "./@services";
// import NavbarFooterWrapper from "./components/home/Navbarfooterwrapper";
// import { PropertyListItemDTO } from "./@types";
// import Script from "next/script";
// import MetaPixel from "./components/MetaPixelPageView/MetaPixel";
// import PromoPopup from "./components/promo/PromoPopup";

// export const metadata: Metadata = {
//   verification: {
//     google: "bZgMGkyhPgtSoOtoMrL5ErGTAumHBcXSTX-Jxhio8tQ",
//     other: {
//       "facebook-domain-verification": "0thsid3v1pwan5p7kjiugdhtbbmcwc",
//     },
//   },
//   metadataBase: new URL("https://www.villasbyserene.in"),
//   title: {
//     default: "Villas by Serene | Handpicked Luxury Villas",
//     template: "%s | Villas by Serene",
//   },
//   description:
//     "Escape to nature with Villas by Serene. Handpicked luxury villas and retreats in India. Perfect for families, couples, and groups seeking private stays with pools and scenic views.",
//   keywords: [
//     "villas near me",
//     "luxury villas near me",
//     "private villa near me",
//     "private pool villa near me",
//     "villas with swimming pool",
//     "resorts near me",
//     "villas in Karjat",
//     "villas in Navi mumbai",
//     "villas in Panvel",
//     "villas in Alibaug",
//     "villas in Pune",
//     "villas in Rajasthan",
//     "villas in Udaipur",
//     "luxury villas in Maharashtra",
//     "luxury villas in India",
//     "private pool villa near Mumbai",
//     "Villas by Serene",
//     "book luxury villas in India",
//     "private villas for rent",
//     "holiday villas with pool",
//     "exclusive villa stays",
//     "eco stays and private retreats",
//     "luxury stays for couples and families",
//     "villa resorts with private pool",
//     "weekend getaway villas",
//     "villas in Goa",
//     "villas in Udaipur",
//     "villas in Rajasthan",
//     "villas in Maharashtra",
//     "villas in Karjat",
//     "villas in Pune",
//     "villas in Alibaug",
//     "villas near Mumbai",
//     "beachfront villas in Goa",
//     "beachfront villas in Alibaug",
//     "hill view villas in Pune",
//     "heritage villas in Udaipur",
//     "romantic villa stays",
//     "family villa getaways",
//     "pool villas for group stays",
//     "boutique luxury villas",
//     "eco-friendly villa stays",
//     "private villas for destination weddings",
//     "corporate retreat villas",
//     "Villas by Serene",
//     "Serene Villas India",
//     "Serene luxury stays",
//     "Serene private retreats",
//   ],
//   openGraph: {
//     type: "website",
//     locale: "en_IN",
//     url: "https://www.villasbyserene.in",
//     title: "Villas by Serene | Handpicked Luxury Villas",
//     description:
//       "Book stunning villas across India. Handpicked by Villas by Serene for unforgettable getaways surrounded by nature.",
//     siteName: "VillasBySerene",
//     images: [
//       {
//         url: "/assets/villasbyserene-dark.png",
//         width: 1200,
//         height: 630,
//         alt: "Villas by Serene",
//       },
//     ],
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "Villas by Serene | Luxury Villas & Nature Retreats",
//     description:
//       "Experience the serenity of luxury villas with pools, scenic hill views, and curated hospitality.",
//     images: ["https://www.villasbyserene.in/assets/villasbyserene-dark.png"],
//     creator: "@villasbyserene",
//   },
//   alternates: {
//     canonical: "https://www.villasbyserene.in",
//   },
//   icons: {
//     icon: "/favicon.ico",
//   },
//   authors: [{ name: "Villas by Serene" }],
//   category: "Holiday Rentals & Hospitality",
// };

// const roboto = Montserrat({
//   weight: ["100", "200", "300", "400", "500", "600", "700"],
//   subsets: ["latin"],
//   variable: "--font-montserrat",
// });

// const ibmPlex = EB_Garamond({
//   weight: ["400", "500", "600", "700"],
//   subsets: ["latin"],
//   variable: "--font-ibmPlex",
// });

// export default async function Layout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   let propertiesData: PropertyListItemDTO[] = [];
//   try {
//     propertiesData = await propertiesService.getProperties();
//   } catch {
//     // backend unavailable at build time
//   }

//   return (
//     <html lang="en" className={roboto.className + " " + ibmPlex.className}>
//       <head>
//         <script
//           dangerouslySetInnerHTML={{
//             __html: `
//     try {
//       var m = localStorage.getItem('theme-mode');
//       if (!m) m = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
//       document.documentElement.classList.add(m);
//     } catch(e) {}
//   `,
//           }}
//         />
//       </head>
//       <body className="flex flex-col min-h-screen">
//         <Script
//           src="https://www.googletagmanager.com/gtag/js?id=G-N8W81KP676"
//           strategy="afterInteractive"
//         />
//         <Script id="google-analytics" strategy="afterInteractive">
//           {`
//             window.dataLayer = window.dataLayer || [];
//             function gtag(){dataLayer.push(arguments);}
//             gtag('js', new Date());
//             gtag('config', 'G-N8W81KP676');
//             gtag('config', 'AW-17413728290/DKRFCMO_05sdEKLQwe9A');
//           `}
//         </Script>
//         <MetaPixel />

//         <ClientProviders propertiesData={propertiesData}>
//           {/* <PromoPopup /> */}
//           <NavbarFooterWrapper>{children}</NavbarFooterWrapper>
//         </ClientProviders>
//       </body>
//     </html>
//   );
// }


import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./globals.css";
import { Montserrat, EB_Garamond } from "next/font/google";
import ClientProviders from "./components/client-providers/ClientProviders";
import { Metadata } from "next";
import { propertiesService } from "./@services";
import NavbarFooterWrapper from "./components/home/Navbarfooterwrapper";
import { PropertyListItemDTO } from "./@types";
import Script from "next/script";
import MetaPixel from "./components/MetaPixelPageView/MetaPixel";
import PromoPopup from "./components/promo/PromoPopup";

export const metadata: Metadata = {
  verification: {
    google: "bZgMGkyhPgtSoOtoMrL5ErGTAumHBcXSTX-Jxhio8tQ",
    other: {
      "facebook-domain-verification": "0thsid3v1pwan5p7kjiugdhtbbmcwc",
    },
  },
  metadataBase: new URL("https://www.villasbyserene.in"),
  title: {
    default: "Villas by Serene | Handpicked Luxury Villas",
    template: "%s | Villas by Serene",
  },
  description:
    "Escape to nature with Villas by Serene. Handpicked luxury villas and retreats in India. Perfect for families, couples, and groups seeking private stays with pools and scenic views.",
  // keywords removed: Google ignores the tag, and the old list named
  // places with no villas (e.g. Goa).
  openGraph: {
    type: "website",
    locale: "en_IN",
    // No url here: every page would inherit the homepage URL.
    // Pages that need og:url set it themselves (property, stays).
    title: "Villas by Serene | Handpicked Luxury Villas",
    description:
      "Book stunning villas across India. Handpicked by Villas by Serene for unforgettable getaways surrounded by nature.",
    siteName: "Villas by Serene", // same spelling everywhere helps Google tie the brand together
    images: [
      {
        url: "/assets/villasbyserene-dark.png",
        width: 1200,
        height: 630,
        alt: "Villas by Serene",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Villas by Serene | Luxury Villas & Nature Retreats",
    description:
      "Experience the serenity of luxury villas with pools, scenic hill views, and curated hospitality.",
    images: ["https://www.villasbyserene.in/assets/villasbyserene-dark.png"],
    creator: "@villasbyserene",
  },
  // No canonical here. A canonical in the root layout is inherited by
  // every page that doesn't set its own, which told Google that
  // /our-story, /contact, /list etc. were copies of the homepage.
  // The homepage sets its own canonical in app/page.tsx.
  icons: {
    icon: "/favicon.ico",
  },
  authors: [{ name: "Villas by Serene" }],
  category: "Holiday Rentals & Hospitality",
};

const SITE = "https://www.villasbyserene.in";

// Brand identity for Google's knowledge graph. Rendered on every page.
// Property pages point to this via brand.@id.
const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "Villas by Serene",
      legalName: "VBS Hospitality Private Limited",
      alternateName: ["VillasBySerene", "VBS"],
      url: SITE,
      logo: `${SITE}/assets/villasbyserene-dark.png`,
      email: "villasbyserene@gmail.com",
      telephone: "+919594377736",
      address: {
        "@type": "PostalAddress",
        streetAddress: "B-104, Yashonarayan CHS, Takka Rd",
        addressLocality: "Panvel",
        addressRegion: "Maharashtra",
        postalCode: "410206",
        addressCountry: "IN",
      },
      sameAs: [
        "https://www.instagram.com/villasbyserene/",
        "https://www.facebook.com/profile.php?id=61576583374198",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      name: "Villas by Serene",
      alternateName: "VillasBySerene",
      url: SITE,
      publisher: { "@id": `${SITE}/#organization` },
    },
  ],
};

const roboto = Montserrat({
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const ibmPlex = EB_Garamond({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-ibmPlex",
});

export default async function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let propertiesData: PropertyListItemDTO[] = [];
  try {
    propertiesData = await propertiesService.getProperties();
  } catch {
    // backend unavailable at build time
  }

  return (
    <html lang="en" className={roboto.className + " " + ibmPlex.className}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
    try {
      var m = localStorage.getItem('theme-mode');
      if (!m) m = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      document.documentElement.classList.add(m);
    } catch(e) {}
  `,
          }}
        />
      </head>
      <body className="flex flex-col min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-N8W81KP676"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-N8W81KP676');
            gtag('config', 'AW-17413728290/DKRFCMO_05sdEKLQwe9A');
          `}
        </Script>
        <MetaPixel />

        <ClientProviders propertiesData={propertiesData}>
          {/* <PromoPopup /> */}
          <NavbarFooterWrapper>{children}</NavbarFooterWrapper>
        </ClientProviders>
      </body>
    </html>
  );
}
