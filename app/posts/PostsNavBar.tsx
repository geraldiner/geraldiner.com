"use client";

import CTAAnchor from "@/components/CTAAnchor";
import { useEffect, useState } from "react";
import config from "../../content/config/config.json";

export default function PostsNavBar({}: {}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const ctaItem = config.nav.find((item) => item.isCTA);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflowY = "hidden";
    } else {
      document.body.style.overflowY = "auto";
    }
  }, [mobileMenuOpen]);

  return (
    <nav
      className="w-full max-w-full fixed top-0 z-50 backdrop-blur border-b border-black/5 dark:border-white/5"
      aria-label="navigation"
    >
      <div className="w-full md:max-w-4xl mx-auto flex justify-between items-center gap-4 px-4 py-3">
        <a href="/" className="font-bold no-underline!">
          geraldiner
        </a>

        {ctaItem && (
          <CTAAnchor href={ctaItem.link} variant="primary" className="w-fit!">
            {ctaItem.label}
          </CTAAnchor>
        )}
      </div>
    </nav>
  );
}
