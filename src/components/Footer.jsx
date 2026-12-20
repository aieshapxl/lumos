import React from "react";
import { Sparkles } from "lucide-react";

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-(--border) bg-(--card)">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 sm:flex-row">
        <div className="flex items-center gap-2">
          <Sparkles size={15} className="text-(--primary)" />
          <span className="text-sm font-semibold tracking-wide text-(--text)">
            lumos.
          </span>
          <span className="text-xs text-(--muted)">
            your little corner of magic
          </span>
        </div>

        <p className="text-[11px] text-(--muted)">
          &copy; {new Date().getFullYear()} lumos. made with a little magic.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
