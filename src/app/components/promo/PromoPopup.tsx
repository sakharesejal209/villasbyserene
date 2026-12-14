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

// New key on purpose. Visitors who already have the old "_seen" value would otherwise stay blocked.
const PROMO_STORAGE_KEY = "vbs_newuser_promo";

const RESHOW_AFTER_MS = 6 * 60 * 60 * 1000; // set to 0 to show on every refresh
const MAX_SHOWS = 3; // stop after this many appearances if never claimed

const SUPPRESS_ROUTES = [/^\/booking/, /^\/checkout/, /^\/admin/];

type PromoState = { claimed: boolean; shownCount: number; lastShownAt: number };

const readPromoState = (): PromoState => {
  try {
    const raw = localStorage.getItem(PROMO_STORAGE_KEY);
    if (raw) return JSON.parse(raw) as PromoState;
  } catch {
    /* ignore */
  }
  return { claimed: false, shownCount: 0, lastShownAt: 0 };
};

const writePromoState = (state: PromoState) => {
  try {
    localStorage.setItem(PROMO_STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
};

export default function PromoPopup() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const onPropertyPage = PROPERTY_ROUTES.some((r) => r.test(pathname));

  const suppressed = SUPPRESS_ROUTES.some((r) => r.test(pathname));

  useEffect(() => {
    if (suppressed) return;
    const state = readPromoState();
    if (state.claimed) return;
    if (state.shownCount >= MAX_SHOWS) return;
    if (Date.now() - state.lastShownAt < RESHOW_AFTER_MS) return;

    const t = setTimeout(() => {
      writePromoState({
        ...state,
        shownCount: state.shownCount + 1,
        lastShownAt: Date.now(),
      });
      setOpen(true);
    }, 3000);
    return () => clearTimeout(t);
  }, [suppressed]);

  const markClaimed = () =>
    writePromoState({ ...readPromoState(), claimed: true });

  const handleClose = () => setOpen(false); // closing alone no longer hides it forever

  const handleCopy = () => {
    navigator.clipboard.writeText("SERENEXMAS15").catch(() => {});
    markClaimed();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCta = () => {
    markClaimed();
    setOpen(false);
    if (!onPropertyPage) {
      router.push("/stays/all");
    }
  };

  if (!open) return null;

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
          },
        },
      }}
    >
      {/* Top — background image with overlay */}
      <Box
        sx={{
          position: "relative",
          backgroundImage:
            "url(https://firebasestorage.googleapis.com/v0/b/villasbyserene-6a7c7.firebasestorage.app/o/xmas-banner.webp?alt=media&token=39fe7c4d-6956-4c86-b6b9-557ba7ddfb7e)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          px: { xs: 3, sm: 4 },
          pt: 4.5,
          pb: 4,
          "&::before": {
            content: '""',
            position: "absolute",
            inset: 0,
            background: "rgba(10,8,4,0.4)",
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

        {/* Eyebrow label */}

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
            Christmas Offer
          </Typography>
          <Typography
            sx={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: { xs: 68, sm: 76 },
              fontWeight: 700,
              lineHeight: 1,
              color: "#fff",
              letterSpacing: "-2px",
              marginY: 2,
            }}
          >
            15%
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
            off on Christmas stays
          </Typography>
        </Box>
      </Box>

      {/* Bottom — dark body */}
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
              // bgcolor: "rgba(255,255,255,0.2)",
            }}
          />
          <Box sx={{ flex: 1, height: "1px" }} />
        </Box>

        {/* Body copy */}
        <Typography
          sx={{
            fontSize: 15,
            fontWeight: 600,
            // color: "#fff",
            textAlign: "center",
            mb: 0.75,
          }}
        >
          Book your Christmas getaway
        </Typography>
        <Typography
          sx={{
            fontSize: 13,
            // color: "rgba(255,255,255,0.4)",
            textAlign: "center",
            mb: 3,
            lineHeight: 1.5,
          }}
        >
          Valid on check-ins from 25th to 26th Dec. Apply at checkout.
        </Typography>

        {/* Coupon code */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            border: "2.5px dashed rgba(200,146,42,0.7)",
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
              // color: "rgba(255,255,255,0.75)",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            SERENEXMAS15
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
          }}
        >
          {onPropertyPage ? "Got It, Apply at Checkout" : "Browse Villas"}
        </Button>

        {/* Footer note */}
        <Typography
          sx={{
            fontSize: 11,
            textAlign: "center",
            letterSpacing: "0.3px",
          }}
        >
          Check-in 25th to 26th Dec only
        </Typography>
      </Box>
    </Dialog>
  );
}
