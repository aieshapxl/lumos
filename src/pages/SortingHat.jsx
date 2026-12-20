import React from "react";
import { Sparkles, WandSparkles, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router";

const SortingHat = () => {
  const navigate = useNavigate()
  return (
    <div className="mx-auto flex max-w-4xl flex-col items-center justify-center py-16 text-center">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[var(--soft)] text-[var(--softText)]">
        <WandSparkles size={38} strokeWidth={1.4} />
      </div>

      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--primary)]">
        <Sparkles size={14} />
        discover your magic
      </p>

      <h1 className="mt-4 text-4xl font-semibold text-[var(--text)]">
        the sorting hat<span className="text-[var(--accent)]">.</span>
      </h1>

      <p className="mt-4 max-w-lg text-sm leading-7 text-[var(--muted)]">
        courage, ambition, wisdom or loyalty? answer a few questions and
        discover which hogwarts house truly belongs to you.
      </p>

      <button
        onClick={() => navigate("/main/house-quiz")}
        type="button"
        className="mt-8 flex items-center gap-2 rounded-xl bg-[var(--primary)] px-6 py-3 text-sm font-medium text-white transition hover:bg-[var(--secondary)] active:scale-[0.98]"
      >
        begin the sorting
        <ArrowRight size={16} />
      </button>

      <p className="mt-5 text-xs text-[var(--muted)]">
        four houses. one magical journey.
      </p>
    </div>
  );
};

export default SortingHat;
