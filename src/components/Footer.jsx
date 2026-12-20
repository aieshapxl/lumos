import React from "react";
import { WandSparkles, Sparkles } from "lucide-react";

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-[#eee5e5] bg-[#fffdfb] px-6 py-5">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#704653]">
          <WandSparkles size={16} className="text-[#b77c8e]" />
          lumos<span className="text-[#c4aa70]">.</span>
        </div>

        <p className="text-xs text-[#a99da1]">
          Made with a little magic and a lot of love.
        </p>

        <div className="flex items-center gap-1.5 text-xs text-[#a47b87]">
          <Sparkles size={13} />
          <span>Find your magic, every day.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
