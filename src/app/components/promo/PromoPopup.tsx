// "use client";
// import { useEffect, useState } from "react";
// import { Box, Button, Dialog, IconButton, Typography } from "@mui/material";
// import { IoClose as CloseIcon } from "react-icons/io5";
// import { usePathname, useRouter } from "next/navigation";

// const PROPERTY_ROUTES = [/^\/property\//, /^\/checkout\//];

// // New key on purpose. Visitors who already have the old "_seen" value would otherwise stay blocked.
// const PROMO_STORAGE_KEY = "vbs_newuser_promo";

// const RESHOW_AFTER_MS = 6 * 60 * 60 * 1000; // set to 0 to show on every refresh
// const MAX_SHOWS = 3; // stop after this many appearances if never claimed

// const SUPPRESS_ROUTES = [/^\/booking/, /^\/checkout/, /^\/admin/];

// type PromoState = { claimed: boolean; shownCount: number; lastShownAt: number };

// const readPromoState = (): PromoState => {
//   try {
//     const raw = localStorage.getItem(PROMO_STORAGE_KEY);
//     if (raw) return JSON.parse(raw) as PromoState;
//   } catch {
//     /* ignore */
//   }
//   return { claimed: false, shownCount: 0, lastShownAt: 0 };
// };

// const writePromoState = (state: PromoState) => {
//   try {
//     localStorage.setItem(PROMO_STORAGE_KEY, JSON.stringify(state));
//   } catch {
//     /* ignore */
//   }
// };

// export default function PromoPopup() {
//   const [open, setOpen] = useState(false);
//   const [copied, setCopied] = useState(false);
//   const router = useRouter();
//   const pathname = usePathname();
//   const onPropertyPage = PROPERTY_ROUTES.some((r) => r.test(pathname));

//   const suppressed = SUPPRESS_ROUTES.some((r) => r.test(pathname));

//   useEffect(() => {
//     if (suppressed) return;
//     const state = readPromoState();
//     if (state.claimed) return;
//     if (state.shownCount >= MAX_SHOWS) return;
//     if (Date.now() - state.lastShownAt < RESHOW_AFTER_MS) return;

//     const t = setTimeout(() => {
//       writePromoState({
//         ...state,
//         shownCount: state.shownCount + 1,
//         lastShownAt: Date.now(),
//       });
//       setOpen(true);
//     }, 3000);
//     return () => clearTimeout(t);
//   }, [suppressed]);

//   const markClaimed = () =>
//     writePromoState({ ...readPromoState(), claimed: true });

//   const handleClose = () => setOpen(false); // closing alone no longer hides it forever

//   const handleCopy = () => {
//     navigator.clipboard.writeText("SERENENEW10").catch(() => {});
//     markClaimed();
//     setCopied(true);
//     setTimeout(() => setCopied(false), 2000);
//   };

//   const handleCta = () => {
//     markClaimed();
//     setOpen(false);
//     if (!onPropertyPage) {
//       router.push("/stays/all");
//     }
//   };

//   if (!open) return null;

//   return (
//     <Dialog
//       open={true}
//       onClose={handleClose}
//       maxWidth="xs"
//       fullWidth
//       disableAutoFocus
//       disableEnforceFocus
//       slotProps={{
//         paper: {
//           sx: {
//             borderRadius: "16px",
//             overflow: "hidden",
//             backgroundImage: "none",
//             bgcolor: "",
//             m: { xs: 2, sm: 3 },
//             border: "0.2px solid rgba(200,146,42,0.7)",
//           },
//         },
//       }}
//     >
//       {/* Top — background image with overlay */}
//       <Box
//         sx={{
//           position: "relative",
//           backgroundImage:
//             "url(https://firebasestorage.googleapis.com/v0/b/villasbyserene-6a7c7.firebasestorage.app/o/ritams-villa%2Fexterior%2FDSC08050.webp?alt=media)",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           px: { xs: 3, sm: 4 },
//           pt: 4.5,
//           pb: 4,
//           "&::before": {
//             content: '""',
//             position: "absolute",
//             inset: 0,
//             background: "rgba(10,8,4,0.5)",
//             pointerEvents: "none",
//           },
//         }}
//       >
//         {/* Close button */}
//         <IconButton
//           size="small"
//           onClick={handleClose}
//           sx={{
//             position: "absolute",
//             top: 14,
//             right: 14,
//             color: "rgba(255,255,255)",
//             zIndex: 10,
//             "&:hover": { color: "#fff", bgcolor: "rgba(0,0,0,0.3)" },
//           }}
//         >
//           <CloseIcon size={15} />
//         </IconButton>

//         {/* Eyebrow label */}

//         {/* Discount block */}
//         <Box sx={{ textAlign: "center", position: "relative", zIndex: 5 }}>
//           <Typography
//             variant="caption"
//             sx={{
//               letterSpacing: "2px",
//               textTransform: "uppercase",
//               color: "#fff",
//               marginBottom: 3,
//               position: "relative",
//             }}
//           >
//             Welcome Offer
//           </Typography>
//           <Typography
//             sx={{
//               fontFamily: "'Playfair Display', Georgia, serif",
//               fontSize: { xs: 68, sm: 76 },
//               fontWeight: 700,
//               lineHeight: 1,
//               color: "#fff",
//               letterSpacing: "-2px",
//               marginY: 2,
//             }}
//           >
//             10%
//           </Typography>
//           <Typography
//             variant="caption"
//             sx={{
//               letterSpacing: "2px",
//               textTransform: "uppercase",
//               color: "#fff",
//               mt: 0.75,
//             }}
//           >
//             off on your first stay
//           </Typography>
//         </Box>
//       </Box>

//       {/* Bottom — dark body */}
//       <Box sx={{ px: { xs: 3, sm: 4 }, pb: 4 }}>
//         {/* Divider */}
//         <Box
//           sx={{
//             display: "flex",
//             alignItems: "center",
//             gap: 1.5,
//             mb: 3,
//           }}
//         >
//           <Box sx={{ flex: 1, height: "1px" }} />
//           <Box
//             sx={{
//               width: 4,
//               height: 4,
//               borderRadius: "50%",
//               // bgcolor: "rgba(255,255,255,0.2)",
//             }}
//           />
//           <Box sx={{ flex: 1, height: "1px" }} />
//         </Box>

//         {/* Body copy */}
//         <Typography
//           sx={{
//             fontSize: 15,
//             fontWeight: 600,
//             // color: "#fff",
//             textAlign: "center",
//             mb: 0.75,
//           }}
//         >
//           Your first booking, our treat
//         </Typography>
//         <Typography
//           sx={{
//             fontSize: 13,
//             // color: "rgba(255,255,255,0.4)",
//             textAlign: "center",
//             mb: 3,
//             lineHeight: 1.5,
//           }}
//         >
//           One-time use per guest. Apply at checkout.
//         </Typography>

//         {/* Coupon code */}
//         <Box
//           sx={{
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "space-between",
//             border: "2.5px dashed rgba(200,146,42,0.7)",
//             borderRadius: "10px",
//             px: 2,
//             py: 1.5,
//             mb: 2.5,
//             bgcolor: "background.paper",
//           }}
//         >
//           <Typography
//             sx={{
//               fontSize: { xs: 13, sm: 14 },
//               fontWeight: 700,
//               letterSpacing: "3px",
//               // color: "rgba(255,255,255,0.75)",
//               fontVariantNumeric: "tabular-nums",
//             }}
//           >
//             SERENENEW10
//           </Typography>
//           <Button size="small" onClick={handleCopy}>
//             {copied ? "Copied" : "Copy"}
//           </Button>
//         </Box>

//         {/* CTA */}
//         <Button
//           variant="contained"
//           fullWidth
//           size="large"
//           onClick={handleCta}
//           sx={{
//             borderRadius: "10px",
//             fontWeight: 600,
//             fontSize: 14,
//             letterSpacing: "0.3px",
//             py: 1.5,
//             mb: 2.5,
//           }}
//         >
//           {onPropertyPage ? "Got It, Apply at Checkout" : "Browse Villas"}
//         </Button>

//         {/* Footer note */}
//         <Typography
//           sx={{
//             fontSize: 11,
//             textAlign: "center",
//             letterSpacing: "0.3px",
//           }}
//         >
//           Valid once per user · No expiry
//         </Typography>
//       </Box>
//     </Dialog>
//   );
// }

// "use client";
// import { useEffect, useState } from "react";
// import { Box, Button, Dialog, IconButton, Typography } from "@mui/material";
// import { IoClose as CloseIcon } from "react-icons/io5";
// import { usePathname, useRouter } from "next/navigation";

// const PROPERTY_ROUTES = [/^\/property\//, /^\/checkout\//];

// // New key on purpose. Visitors who already have the old "_seen" value would otherwise stay blocked.
// const PROMO_STORAGE_KEY = "vbs_newuser_promo";

// const RESHOW_AFTER_MS = 6 * 60 * 60 * 1000; // set to 0 to show on every refresh
// const MAX_SHOWS = 3; // stop after this many appearances if never claimed

// const SUPPRESS_ROUTES = [/^\/booking/, /^\/checkout/, /^\/admin/];

// type PromoState = { claimed: boolean; shownCount: number; lastShownAt: number };

// const readPromoState = (): PromoState => {
//   try {
//     const raw = localStorage.getItem(PROMO_STORAGE_KEY);
//     if (raw) return JSON.parse(raw) as PromoState;
//   } catch {
//     /* ignore */
//   }
//   return { claimed: false, shownCount: 0, lastShownAt: 0 };
// };

// const writePromoState = (state: PromoState) => {
//   try {
//     localStorage.setItem(PROMO_STORAGE_KEY, JSON.stringify(state));
//   } catch {
//     /* ignore */
//   }
// };

// export default function PromoPopup() {
//   const [open, setOpen] = useState(false);
//   const [copied, setCopied] = useState(false);
//   const router = useRouter();
//   const pathname = usePathname();
//   const onPropertyPage = PROPERTY_ROUTES.some((r) => r.test(pathname));

//   const suppressed = SUPPRESS_ROUTES.some((r) => r.test(pathname));

//   useEffect(() => {
//     if (suppressed) return;
//     const state = readPromoState();
//     if (state.claimed) return;
//     if (state.shownCount >= MAX_SHOWS) return;
//     if (Date.now() - state.lastShownAt < RESHOW_AFTER_MS) return;

//     const t = setTimeout(() => {
//       writePromoState({
//         ...state,
//         shownCount: state.shownCount + 1,
//         lastShownAt: Date.now(),
//       });
//       setOpen(true);
//     }, 3000);
//     return () => clearTimeout(t);
//   }, [suppressed]);

//   const markClaimed = () =>
//     writePromoState({ ...readPromoState(), claimed: true });

//   const handleClose = () => setOpen(false); // closing alone no longer hides it forever

//   const handleCopy = () => {
//     navigator.clipboard.writeText("SERENENEW10").catch(() => {});
//     markClaimed();
//     setCopied(true);
//     setTimeout(() => setCopied(false), 2000);
//   };

//   const handleCta = () => {
//     markClaimed();
//     setOpen(false);
//     if (!onPropertyPage) {
//       router.push("/stays/all");
//     }
//   };

//   if (!open) return null;

//   return (
//     <Dialog
//       open={true}
//       onClose={handleClose}
//       maxWidth="xs"
//       fullWidth
//       disableAutoFocus
//       disableEnforceFocus
//       slotProps={{
//         paper: {
//           sx: {
//             borderRadius: "16px",
//             overflow: "hidden",
//             backgroundImage: "none",
//             bgcolor: "",
//             m: { xs: 2, sm: 3 },
//             border: "0.2px solid rgba(200,146,42,0.7)",
//           },
//         },
//       }}
//     >
//       {/* Top — background image with overlay */}
//       <Box
//         sx={{
//           position: "relative",
//           backgroundImage:
//             "url(https://firebasestorage.googleapis.com/v0/b/villasbyserene-6a7c7.firebasestorage.app/o/ritams-villa%2Fexterior%2FDSC08050.webp?alt=media)",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           px: { xs: 3, sm: 4 },
//           pt: 4.5,
//           pb: 4,
//           "&::before": {
//             content: '""',
//             position: "absolute",
//             inset: 0,
//             background: "rgba(10,8,4,0.5)",
//             pointerEvents: "none",
//           },
//         }}
//       >
//         {/* Close button */}
//         <IconButton
//           size="small"
//           onClick={handleClose}
//           sx={{
//             position: "absolute",
//             top: 14,
//             right: 14,
//             color: "rgba(255,255,255)",
//             zIndex: 10,
//             "&:hover": { color: "#fff", bgcolor: "rgba(0,0,0,0.3)" },
//           }}
//         >
//           <CloseIcon size={15} />
//         </IconButton>

//         {/* Eyebrow label */}

//         {/* Discount block */}
//         <Box sx={{ textAlign: "center", position: "relative", zIndex: 5 }}>
//           <Typography
//             variant="caption"
//             sx={{
//               letterSpacing: "2px",
//               textTransform: "uppercase",
//               color: "#fff",
//               marginBottom: 3,
//               position: "relative",
//             }}
//           >
//             Welcome Offer
//           </Typography>
//           <Typography
//             sx={{
//               fontFamily: "'Playfair Display', Georgia, serif",
//               fontSize: { xs: 68, sm: 76 },
//               fontWeight: 700,
//               lineHeight: 1,
//               color: "#fff",
//               letterSpacing: "-2px",
//               marginY: 2,
//             }}
//           >
//             10%
//           </Typography>
//           <Typography
//             variant="caption"
//             sx={{
//               letterSpacing: "2px",
//               textTransform: "uppercase",
//               color: "#fff",
//               mt: 0.75,
//             }}
//           >
//             off on your first stay
//           </Typography>
//         </Box>
//       </Box>

//       {/* Bottom — dark body */}
//       <Box sx={{ px: { xs: 3, sm: 4 }, pb: 4 }}>
//         {/* Divider */}
//         <Box
//           sx={{
//             display: "flex",
//             alignItems: "center",
//             gap: 1.5,
//             mb: 3,
//           }}
//         >
//           <Box sx={{ flex: 1, height: "1px" }} />
//           <Box
//             sx={{
//               width: 4,
//               height: 4,
//               borderRadius: "50%",
//               // bgcolor: "rgba(255,255,255,0.2)",
//             }}
//           />
//           <Box sx={{ flex: 1, height: "1px" }} />
//         </Box>

//         {/* Body copy */}
//         <Typography
//           sx={{
//             fontSize: 15,
//             fontWeight: 600,
//             // color: "#fff",
//             textAlign: "center",
//             mb: 0.75,
//           }}
//         >
//           Your first booking, our treat
//         </Typography>
//         <Typography
//           sx={{
//             fontSize: 13,
//             // color: "rgba(255,255,255,0.4)",
//             textAlign: "center",
//             mb: 3,
//             lineHeight: 1.5,
//           }}
//         >
//           One-time use per guest. Apply at checkout.
//         </Typography>

//         {/* Coupon code */}
//         <Box
//           sx={{
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "space-between",
//             border: "2.5px dashed rgba(200,146,42,0.7)",
//             borderRadius: "10px",
//             px: 2,
//             py: 1.5,
//             mb: 2.5,
//             bgcolor: "background.paper",
//           }}
//         >
//           <Typography
//             sx={{
//               fontSize: { xs: 13, sm: 14 },
//               fontWeight: 700,
//               letterSpacing: "3px",
//               // color: "rgba(255,255,255,0.75)",
//               fontVariantNumeric: "tabular-nums",
//             }}
//           >
//             SERENENEW10
//           </Typography>
//           <Button size="small" onClick={handleCopy}>
//             {copied ? "Copied" : "Copy"}
//           </Button>
//         </Box>

//         {/* CTA */}
//         <Button
//           variant="contained"
//           fullWidth
//           size="large"
//           onClick={handleCta}
//           sx={{
//             borderRadius: "10px",
//             fontWeight: 600,
//             fontSize: 14,
//             letterSpacing: "0.3px",
//             py: 1.5,
//             mb: 2.5,
//           }}
//         >
//           {onPropertyPage ? "Got It, Apply at Checkout" : "Browse Villas"}
//         </Button>

//         {/* Footer note */}
//         <Typography
//           sx={{
//             fontSize: 11,
//             textAlign: "center",
//             letterSpacing: "0.3px",
//           }}
//         >
//           Valid once per user · No expiry
//         </Typography>
//       </Box>
//     </Dialog>
//   );
// }

"use client";
import { useEffect, useState } from "react";
import { Box, Button, Dialog, IconButton, Typography } from "@mui/material";
import { IoClose as CloseIcon } from "react-icons/io5";
import { usePathname, useRouter } from "next/navigation";

const PROPERTY_ROUTES = [/^\/property\//, /^\/checkout\//];

// Popup never shows on these routes
const SUPPRESS_ROUTES = [/^\/booking/, /^\/checkout/, /^\/admin/];

// NEW: the Meta ad lands here, so visitors on this route always see the New Year offer
const AD_LANDING_ROUTES = [/^\/stays\/all/];

const RESHOW_AFTER_MS = 6 * 60 * 60 * 1000; // set to 0 to show on every refresh
const MAX_SHOWS = 3; // stop after this many appearances if never claimed

// ── Offers ───────────────────────────────────────────────────────
// NEW: one config per offer. Each has its own storage key, so dismissing one
// never hides the other.
type Offer = {
  storageKey: string;
  eyebrow: string;
  headline: string;
  subline: string;
  title: string;
  body: string;
  code: string;
  footer: string;
  endsAt: number; // popup stops showing after this time
  bannerUrl?: string; // optional. Without it the banner uses a green gradient
};

// NEW: path to your New Year GIF. Put the file in the /public folder and set the
// path from there, for example a file at public/promo/new-year.gif is "/promo/new-year.gif".
// Keep the GIF under about 1 MB so it loads fast on mobile data.
const NEW_YEAR_BANNER_GIF = "/assets/nye.gif";

const NEW_YEAR: Offer = {
  storageKey: "vbs_nye_promo",
  eyebrow: "New Year Offer",
  headline: "31%",
  subline: "off on your 2nd night",
  title: "Ring in the New Year with us",
  body: "Check in on 31st Dec and get 31% off your 2nd night (1st Jan). Apply at checkout.",
  code: "SERENENYE31",
  footer: "Check-in 31st Dec only · Stays of 2 nights or more",
  endsAt: new Date("2026-12-31T23:59:59+05:30").getTime(),
  bannerUrl: NEW_YEAR_BANNER_GIF, // CHANGED: the GIF plays in the top banner
};

// CHANGED: the Christmas offer has ended and is removed. Only the New Year
// offer is left, and it stops showing by itself after its end time.
const pickOffer = (now: number): Offer | null =>
  now > NEW_YEAR.endsAt ? null : NEW_YEAR;

type PromoState = { claimed: boolean; shownCount: number; lastShownAt: number };

const readPromoState = (key: string): PromoState => {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as PromoState;
  } catch {
    /* ignore */
  }
  return { claimed: false, shownCount: 0, lastShownAt: 0 };
};

const writePromoState = (key: string, state: PromoState) => {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    /* ignore */
  }
};

export default function PromoPopup() {
  const [open, setOpen] = useState(false);
  const [offer, setOffer] = useState<Offer | null>(null);
  const [copied, setCopied] = useState(false);
  const [shownHeadline, setShownHeadline] = useState(""); // NEW: for the count-up
  const router = useRouter();
  const pathname = usePathname();
  const onPropertyPage = PROPERTY_ROUTES.some((r) => r.test(pathname));
  const onAdLanding = AD_LANDING_ROUTES.some((r) => r.test(pathname));
  const stayHere = onPropertyPage || onAdLanding; // CTA just closes on these pages

  const suppressed = SUPPRESS_ROUTES.some((r) => r.test(pathname));

  useEffect(() => {
    if (suppressed) return;
    const next = pickOffer(Date.now());
    if (!next) return;

    const state = readPromoState(next.storageKey);
    if (state.claimed) return;
    if (state.shownCount >= MAX_SHOWS) return;
    if (Date.now() - state.lastShownAt < RESHOW_AFTER_MS) return;

    const t = setTimeout(() => {
      writePromoState(next.storageKey, {
        ...state,
        shownCount: state.shownCount + 1,
        lastShownAt: Date.now(),
      });
      setOffer(next);
      setOpen(true);
    }, 3000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [suppressed]);

  // NEW: the big number counts up from 0 when the popup opens (about 0.9 s).
  // Skipped for people who have reduced motion turned on.
  useEffect(() => {
    if (!open || !offer) return;
    const target = parseInt(offer.headline, 10);
    const suffix = offer.headline.replace(/[0-9]/g, "");
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!Number.isFinite(target) || reduceMotion) {
      setShownHeadline(offer.headline);
      return;
    }
    const DURATION = 900;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / DURATION, 1);
      const eased = 1 - Math.pow(1 - p, 3); // ease out
      setShownHeadline(`${Math.round(target * eased)}${suffix}`);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [open, offer]);

  const markClaimed = () => {
    if (!offer) return;
    writePromoState(offer.storageKey, {
      ...readPromoState(offer.storageKey),
      claimed: true,
    });
  };

  const handleClose = () => setOpen(false); // closing alone no longer hides it forever

  const handleCopy = () => {
    if (!offer) return;
    navigator.clipboard.writeText(offer.code).catch(() => {});
    markClaimed();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCta = () => {
    markClaimed();
    setOpen(false);
    if (!stayHere) {
      router.push("/stays/all");
    }
  };

  if (!open || !offer) return null;

  return (
    <Dialog
      open={true}
      onClose={handleClose}
      maxWidth="xs"
      fullWidth
      disableAutoFocus
      disableEnforceFocus
      slotProps={{
        paper: {
          sx: {
            borderRadius: "16px",
            overflow: "hidden",
            backgroundImage: "none",
            bgcolor: "",
            m: { xs: 2, sm: 3 },
            border: "0.2px solid rgba(200,146,42,0.7)",
            // NEW: soft rise-in when the popup opens
            animation: "promoIn 320ms cubic-bezier(0.2, 0.8, 0.2, 1) both",
            "@keyframes promoIn": {
              from: { opacity: 0, transform: "translateY(14px) scale(0.97)" },
              to: { opacity: 1, transform: "none" },
            },
            "@media (prefers-reduced-motion: reduce)": { animation: "none" },
          },
        },
      }}
    >
      {/* Top — background image (or gradient) with overlay */}
      <Box
        sx={{
          position: "relative",
          backgroundImage: offer.bannerUrl
            ? `url(${offer.bannerUrl})`
            : "linear-gradient(135deg, #1B4332 0%, #0a0804 100%)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          px: { xs: 3, sm: 4 },
          pt: 4.5,
          pb: 5,
          "&::before": {
            content: '""',
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
          },
        }}
      >
        {/* Close button */}
        <IconButton
          size="small"
          onClick={handleClose}
          sx={{
            position: "absolute",
            top: 14,
            right: 14,
            color: "rgba(255,255,255)",
            zIndex: 10,
            "&:hover": { color: "#fff", bgcolor: "rgba(0,0,0,0.3)" },
          }}
        >
          <CloseIcon size={15} />
        </IconButton>

        {/* Discount block */}
        <Box sx={{ textAlign: "center", position: "relative", zIndex: 5 }}>
          <Typography
            variant="caption"
            sx={{
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: "#fff",
              marginBottom: 3,
              position: "relative",
            }}
          >
            {offer.eyebrow}
          </Typography>
          <Typography
            sx={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: { xs: 68, sm: 76 },
              fontWeight: 700,
              lineHeight: 1,
              color: "#fff",
              letterSpacing: "-2px",
              fontVariantNumeric: "tabular-nums",
              marginY: 2,
            }}
          >
            {shownHeadline || offer.headline}
          </Typography>
          <Typography
            variant="caption"
            sx={{
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: "#fff",
              mt: 0.75,
            }}
          >
            {offer.subline}
          </Typography>
        </Box>
      </Box>

      {/* Bottom — body */}
      <Box sx={{ px: { xs: 3, sm: 4 }, pb: 4 }}>
        {/* Divider */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            mb: 3,
          }}
        >
          <Box sx={{ flex: 1, height: "1px" }} />
          <Box
            sx={{
              width: 4,
              height: 4,
              borderRadius: "50%",
            }}
          />
          <Box sx={{ flex: 1, height: "1px" }} />
        </Box>

        {/* Body copy */}
        <Typography
          sx={{
            fontSize: 15,
            fontWeight: 600,
            textAlign: "center",
            mb: 0.75,
          }}
        >
          {offer.title}
        </Typography>
        <Typography
          sx={{
            fontSize: 13,
            textAlign: "center",
            mb: 3,
            lineHeight: 1.5,
          }}
        >
          {offer.body}
        </Typography>

        {/* Coupon code */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            border: "2.5px dashed rgba(200,146,42,0.7)",
            // NEW: border turns green for a moment after copying
            borderColor: copied ? "success.main" : "rgba(200,146,42,0.7)",
            transition: "border-color 0.2s ease",
            borderRadius: "10px",
            px: 2,
            py: 1.5,
            mb: 2.5,
            bgcolor: "background.paper",
          }}
        >
          <Typography
            sx={{
              fontSize: { xs: 13, sm: 14 },
              fontWeight: 700,
              letterSpacing: "3px",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {offer.code}
          </Typography>
          <Button size="small" onClick={handleCopy}>
            {copied ? "Copied" : "Copy"}
          </Button>
        </Box>

        {/* CTA */}
        <Button
          variant="contained"
          fullWidth
          size="large"
          onClick={handleCta}
          sx={{
            borderRadius: "10px",
            fontWeight: 600,
            fontSize: 14,
            letterSpacing: "0.3px",
            py: 1.5,
            mb: 2.5,
            // NEW: small lift on hover, small press on click
            transition: "transform 0.15s ease",
            "&:hover": { transform: "translateY(-1px)" },
            "&:active": { transform: "scale(0.98)" },
            "@media (prefers-reduced-motion: reduce)": {
              transition: "none",
              "&:hover, &:active": { transform: "none" },
            },
          }}
        >
          {stayHere ? "Got It, Apply at Checkout" : "Browse Villas"}
        </Button>

        {/* Footer note */}
        <Typography
          sx={{
            fontSize: 11,
            textAlign: "center",
            letterSpacing: "0.3px",
          }}
        >
          {offer.footer}
        </Typography>
      </Box>
    </Dialog>
  );
}
