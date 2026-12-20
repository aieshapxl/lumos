import { WandSparkles, Sparkles } from "lucide-react";

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--card)] px-6 py-5">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
        <div className="flex items-center gap-2 text-sm font-semibold text-[var(--secondary)]">
          <WandSparkles size={16} className="text-[var(--primary)]" />
          lumos<span className="text-[var(--accent)]">.</span>
        </div>

        <p className="text-xs text-[var(--muted)]">
          made with a little magic and a lot of love.
        </p>

        <div className="flex items-center gap-1.5 text-xs text-[var(--primary)]">
          <Sparkles size={13} />
          <span>find your magic, every day.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
