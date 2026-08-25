"use client";

import { setLayoutVariant, useLayoutVariant, type LayoutVariant } from "@/lib/layoutVariant";

const options: { value: LayoutVariant; label: string; hint: string }[] = [
  { value: "opt1", label: "Opt-1", hint: "Etiketli 102px menü" },
  { value: "opt2", label: "Opt-2", hint: "72px ikon menü, hover ile açılır" },
  { value: "opt3", label: "Opt-3", hint: "Tek menü, üstteki bölüm seçici ile değişir" },
];

/** Preview control for comparing the two Figma navigation frames. */
export function VariantSwitcher() {
  const variant = useLayoutVariant();

  return (
    <div className="fixed right-6 bottom-6 z-50 flex items-center gap-1 rounded-full border border-stroke bg-white/95 p-1 shadow-[0_10px_24px_rgba(26,40,84,0.12)] backdrop-blur">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          title={option.hint}
          onClick={() => setLayoutVariant(option.value)}
          aria-pressed={variant === option.value}
          className={`cursor-pointer rounded-full px-3 py-1.5 font-display text-[12px] font-semibold ${
            variant === option.value
              ? "bg-brand text-brand-strong"
              : "text-muted hover:bg-hairline hover:text-ink"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
