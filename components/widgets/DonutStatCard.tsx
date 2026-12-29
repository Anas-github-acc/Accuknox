"use client";

import { useState } from "react";
import type { ChartSegment } from "@/types/dashboard";

interface DonutStatCardProps {
  total: number;
  totalLabel?: string;
  segments: ChartSegment[];
}

/** Donut Stat Card inspired by 21st.dev Stat Card & Beautiful UI tokens */
export function DonutStatCard({
  total,
  totalLabel = "Total",
  segments,
}: DonutStatCardProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const sum = segments.reduce((acc, s) => acc + s.value, 0) || 1;
  const size = 140;
  const strokeWidth = 18;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  // Compute dash offsets sequentially around the ring
  const arcs = segments.reduce<
    Array<{
      segment: ChartSegment;
      dashLength: number;
      offset: number;
    }>
  >((acc, segment) => {
    const previousLength = acc.reduce((len, item) => len + item.dashLength, 0);
    const dashLength = (segment.value / sum) * circumference;
    acc.push({
      segment,
      dashLength,
      offset: -previousLength,
    });
    return acc;
  }, []);

  const activeSegment = hoveredIndex !== null ? segments[hoveredIndex] : null;

  return (
    <div className="flex flex-1 flex-wrap items-center gap-4 py-1 sm:flex-nowrap sm:gap-6">
      <div className="relative flex size-[120px] shrink-0 items-center justify-center sm:size-[140px]">
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
          role="img"
          aria-label={`Donut chart showing ${total} ${totalLabel}`}
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--line)"
            strokeWidth={strokeWidth}
          />
          {arcs.map((arc, index) => {
            const isDimmed = hoveredIndex !== null && hoveredIndex !== index;
            return (
              <circle
                key={arc.segment.label}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={arc.segment.color}
                strokeWidth={hoveredIndex === index ? strokeWidth + 2 : strokeWidth}
                strokeDasharray={`${arc.dashLength} ${circumference}`}
                strokeDashoffset={arc.offset}
                className="cursor-pointer transition-all duration-200"
                style={{ opacity: isDimmed ? 0.35 : 1 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              />
            );
          })}
        </svg>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <span className="text-[18px] font-bold leading-tight tracking-tight text-ink tabular-nums">
            {activeSegment ? activeSegment.value.toLocaleString() : total.toLocaleString()}
          </span>
          <span className="max-w-[78px] truncate text-[11px] font-medium text-ink-2">
            {activeSegment ? activeSegment.label : totalLabel}
          </span>
        </div>
      </div>

      <ul className="flex min-w-0 flex-1 flex-col gap-2">
        {segments.map((segment, index) => {
          const isActive = hoveredIndex === index;
          return (
            <li
              key={segment.label}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`flex cursor-pointer items-center gap-2 rounded-md px-1.5 py-0.5 text-[12.5px] transition-colors ${
                isActive ? "bg-hover text-ink" : "text-ink-2"
              }`}
            >
              <span
                className="size-2.5 shrink-0 rounded-[3px]"
                style={{ backgroundColor: segment.color }}
                aria-hidden
              />
              <span className="font-medium leading-tight text-ink">
                {segment.label}{" "}
                <span className="font-normal text-ink-2 tabular-nums">
                  ({segment.value})
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
