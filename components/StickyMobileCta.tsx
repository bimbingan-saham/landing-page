"use client";

import { useEffect, useState } from "react";

export default function StickyMobileCta() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    setDismissed(sessionStorage.getItem("stickyCtaDismissed") === "1");
  }, []);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleDismiss = () => {
    sessionStorage.setItem("stickyCtaDismissed", "1");
    setDismissed(true);
  };

  if (dismissed || !visible) return null;

  return (
    <div
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center gap-3 px-4"
      style={{
        height: "60px",
        background: "rgba(13,30,74,0.97)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        borderTop: "1px solid rgba(212,168,87,0.5)",
      }}
    >
      <button
        onClick={handleDismiss}
        aria-label="Tutup"
        className="flex-shrink-0 flex items-center justify-center text-white/50 hover:text-white"
        style={{ width: "24px", height: "24px" }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <span className="flex-1 text-white text-sm font-medium leading-tight">
        Video Course mulai Rp 49rb
      </span>

      <a
        href="#produk"
        className="flex-shrink-0 text-white text-sm font-semibold"
        style={{
          background: "#651818",
          borderRadius: "8px",
          padding: "9px 18px",
          textDecoration: "none",
          whiteSpace: "nowrap",
        }}
      >
        Lihat Paket
      </a>
    </div>
  );
}
