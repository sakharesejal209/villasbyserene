"use client";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/hooks/useAuth";

const PIXEL_ID = "1737587664198741";

export default function MetaPixel() {
  const pathname = usePathname();
  const isFirstLoad = useRef(true);
  const pixelInitialized = useRef(false);
  const { user, loading } = useAuth();

  // Re-init with user data once auth resolves
  useEffect(() => {
    if (loading) return;
    if (!pixelInitialized.current) return; // script not loaded yet
    if ((window as any).fbq) {
      (window as any).fbq("init", PIXEL_ID, {
        em: user?.email ?? "",
        ph: user?.phone ?? "",
        fn: user?.full_name?.split(" ")[0] ?? "",
        ln: user?.full_name?.split(" ").slice(1).join(" ") ?? "",
      });
    }
  }, [loading, user]);

  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return;
    }
    (window as any).fbq?.("track", "PageView");
  }, [pathname]);

  return (
    <Script
      id="meta-pixel"
      strategy="afterInteractive"
      onLoad={() => {
        pixelInitialized.current = true;
        // init fires from the inline script below,
        // the useEffect above re-inits with user data once auth resolves
      }}
    >
      {`
        !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
        n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
        document,'script','https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '${PIXEL_ID}');
        fbq('track', 'PageView');
      `}
    </Script>
  );
}
