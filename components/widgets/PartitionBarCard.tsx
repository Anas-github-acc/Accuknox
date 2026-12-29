"use client";

import { useState } from "react";
import type { ChartSegment } from "@/types/dashboard";

interface PartitionBarCardProps {
  total: number;
  totalLabel?: string;
  segments: ChartSegment[];
}

/**
 * Partition Bar Card inspired by 21st.dev (@8starlabs/components/partition-bar)
 * Splits into proportional colored segments to visualize parts of a whole.
 */
export function PartitionBarCard({
  total,
  totalLabel = "Total",
  segments,
}: PartitionBarCardProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const sum = segments.reduce((acc, s) => acc + s.value, 0) || 1;

  // Show the top 4 primary severity buckets in the legend to match the clean 2x2 grid,
  // or all non-zero segments if <= 4
  const legendSegments = segments.slice(0, 4);

  return (
    <div className="flex flex-1 flex-col justify-between gap-4 py-1">
      <div className="flex flex-col gap-3">
        <div className="flex items-baseline gap-2">
          <span className="text-[18px] font-bold tracking-tight text-ink tabular-nums">
            {total.toLocaleString()}
          </span>
          <span className="text-[13px] font-medium text-ink-2">{totalLabel}</span>
        </div>

        {/* 21st.dev Partition Bar proportional segmented track */}
        <div
          className="flex h-3.5 w-full overflow-hidden rounded-full bg-inset p-0.5 shadow-hairline"
          role="img"
          aria-label={`${total} ${totalLabel}`}
        >
          {segments.map((segment, index) => {
            const pct = (segment.value / sum) * 100;
            if (pct <= 0) return null;
            const isDimmed = hoveredIndex !== null && hoveredIndex !== index;
            return (
              <div
                key={segment.label}
                title={`${segment.label}: ${segment.value}`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="h-full cursor-pointer transition-opacity duration-150 first:rounded-l-full last:rounded-r-full"
                style={{
                  width: `${Math.max(pct, 2)}%`,
                  backgroundColor: segment.color,
                  opacity: isDimmed ? 0.35 : 1,
                }}
              />
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 pt-1">
        {legendSegments.map((segment, index) => {
          const isActive = hoveredIndex === index;
          return (
            <div
              key={segment.label}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`flex cursor-pointer items-center gap-2 rounded-md px-1 py-0.5 text-[12.5px] transition-colors ${
                isActive ? "bg-hover" : ""
              }`}
            >
              <span
                className="size-2.5 shrink-0 rounded-[3px]"
                style={{ backgroundColor: segment.color }}
                aria-hidden
              />
              <span className="truncate font-medium text-ink">
                {segment.label}{" "}
                <span className="font-normal text-ink-2 tabular-nums">
                  ({segment.value})
                </span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
