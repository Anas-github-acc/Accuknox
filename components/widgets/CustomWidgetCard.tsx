"use client";

import { ValuePill } from "@/components/atoms/ValuePill";

interface CustomWidgetCardProps {
  text: string;
  categoryLabel: string;
  isCustom?: boolean;
}

export function CustomWidgetCard({
  text,
  categoryLabel,
  isCustom,
}: CustomWidgetCardProps) {
  return (
    <div className="flex flex-1 flex-col justify-between gap-3 py-1">
      <p className="text-[13.5px] leading-relaxed text-ink-2 whitespace-pre-line">
        {text}
      </p>
      <div className="flex items-center justify-between pt-2 border-t border-line/70">
        <ValuePill tone={isCustom ? "accent" : "neutral"}>
          {isCustom ? "Custom Widget" : categoryLabel}
        </ValuePill>
        <span className="text-[11.5px] text-ink-3">Active</span>
      </div>
    </div>
  );
}
