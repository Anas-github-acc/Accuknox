"use client";

import { useState } from "react";
import {
  ChevronDown,
  Clock,
  MoreVertical,
  Plus,
  RotateCcw,
  RotateCw,
  SlidersHorizontal,
} from "lucide-react";
import { Button } from "@/components/atoms/Button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useDashboardStore } from "@/store/useDashboardStore";
import type { TimeRangeOption } from "@/types/dashboard";

const TIME_RANGES: TimeRangeOption[] = [
  "Last 2 days",
  "Last 7 days",
  "Last 30 days",
];

export function DashboardToolbar() {
  const {
    title,
    timeRange,
    setTimeRange,
    openDrawer,
    refreshDashboard,
    resetDashboard,
    categories,
    toggleWidget,
    searchQuery,
    setSearchQuery,
  } = useDashboardStore();

  const [isSpinning, setIsSpinning] = useState(false);

  const handleRefresh = () => {
    setIsSpinning(true);
    refreshDashboard();
    setTimeout(() => setIsSpinning(false), 450);
  };

  const handleEnableAll = () => {
    categories.forEach((cat) => {
      cat.widgets.forEach((w) => {
        if (!w.enabled) toggleWidget(cat.id, w.id, true);
      });
    });
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-5">
      <div className="flex items-center gap-3">
        <h1 className="text-[18px] font-bold tracking-tight text-ink">{title}</h1>
        {searchQuery.trim() && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="rounded-full bg-accent-tint px-2.5 py-0.5 text-[12px] font-medium text-accent-ink transition-opacity hover:opacity-80"
          >
            Filtered: &ldquo;{searchQuery.trim()}&rdquo; ×
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        {/* Add Widget + button (Beautiful UI Button) */}
        <Button
          variant="secondary"
          size="sm"
          onClick={() => openDrawer("cspm")}
          className="h-8 rounded-md px-3 text-[13px] font-medium"
        >
          <span>Add Widget</span>
          <Plus className="size-3.5 text-ink-2" aria-hidden />
        </Button>

        {/* Refresh Icon Button */}
        <Button
          variant="secondary"
          size="sm"
          onClick={handleRefresh}
          aria-label="Refresh dashboard"
          title="Refresh dashboard"
          className="size-8 rounded-md p-0"
        >
          <RotateCw
            className={`size-3.5 text-ink-2 transition-transform duration-500 ${
              isSpinning ? "rotate-360" : ""
            }`}
          />
        </Button>

        {/* Three-dots More Actions Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label="Dashboard options"
            className="inline-flex size-8 items-center justify-center rounded-md bg-surface text-ink-2 shadow-btn transition-colors hover:bg-inset hover:text-ink"
          >
            <MoreVertical className="size-3.5" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => openDrawer("cspm")}>
                <SlidersHorizontal className="size-3.5" />
                <span>Personalize Widgets</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleEnableAll}>
                <Plus className="size-3.5" />
                <span>Show All Widgets</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={resetDashboard}>
                <RotateCcw className="size-3.5" />
                <span>Reset Default JSON</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Time Range Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger className="inline-flex h-8 items-center gap-2 rounded-md border border-[#141470]/60 bg-surface px-2.5 text-[12.5px] font-semibold text-[#141470] shadow-xs transition-colors hover:bg-inset dark:border-accent/60 dark:text-accent-ink">
            <Clock className="size-3.5 shrink-0" aria-hidden />
            <span className="h-3.5 w-px bg-[#141470]/25 dark:bg-accent/30" aria-hidden />
            <span>{timeRange}</span>
            <ChevronDown className="size-3.5 opacity-80" aria-hidden />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40">
            <DropdownMenuGroup>
              {TIME_RANGES.map((option) => (
                <DropdownMenuItem
                  key={option}
                  onClick={() => setTimeRange(option)}
                  className={option === timeRange ? "font-semibold text-accent-ink" : ""}
                >
                  {option}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
