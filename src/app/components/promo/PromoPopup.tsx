"use client";
import { useEffect, useState } from "react";
import { Box, Button, Dialog, IconButton, Typography } from "@mui/material";
import { IoClose as CloseIcon } from "react-icons/io5";
import { usePathname, useRouter } from "next/navigation";

const PROMO_STORAGE_KEY = "vbs_newuser_promo_seen";

const PROPERTY_ROUTES = [/^\/property\//, /^\/checkout\//];

export default function PromoPopup() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const onPropertyPage = PROPERTY_ROUTES.some((r) => r.test(pathname));

  useEffect(() => {
    try {
      if (localStorage.getItem(PROMO_STORAGE_KEY)) return;
    } catch {
      /* ignore */
    }
    const t = setTimeout(() => setOpen(true), 3000);
    return () => clearTimeout(t);
  }, []);

  const handleClose = () => {
    try {
      localStorage.setItem(PROMO_STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
    setOpen(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText("SERENENEW10").catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCta = () => {
    handleClose();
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
            "url(https://firebasestorage.googleapis.com/v0/b/villasbyserene-6a7c7.firebasestorage.app/o/ritams-villa%2Fexterior%2FDSC08050.webp?alt=media)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          px: { xs: 3, sm: 4 },
          pt: 4.5,
          pb: 4,
          "&::before": {
            content: '""',
            position: "absolute",
            inset: 0,
            background: "rgba(10,8,4,0.5)",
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
            Welcome Offer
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
            10%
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
            off on your first stay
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
          Your first booking, our treat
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
          One-time use per guest. Apply at checkout.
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
            SERENENEW10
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
          Valid once per user · No expiry
        </Typography>
      </Box>
    </Dialog>
  );
}
