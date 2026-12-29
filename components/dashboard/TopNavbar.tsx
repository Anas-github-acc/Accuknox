"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Bell, ChevronDown, ChevronRight, Moon, Search, Sun, X } from "lucide-react";
import GlideMenu from "@/components/primitives/GlideMenu";
import { ValuePill } from "@/components/atoms/ValuePill";
import { Switch } from "@/components/atoms/Switch";
import { useDashboardStore } from "@/store/useDashboardStore";

export function TopNavbar() {
  const {
    breadcrumb,
    categories,
    searchQuery,
    setSearchQuery,
    toggleWidget,
    setHighlightedWidgetId,
  } = useDashboardStore();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const searchWrapperRef = useRef<HTMLDivElement>(null);

  // Sync dark mode class on <html>
  const handleThemeToggle = (nextDark: boolean) => {
    setIsDark(nextDark);
    document.documentElement.classList.add("theme-switching");
    document.documentElement.classList.toggle("dark", nextDark);
    requestAnimationFrame(() => {
      document.documentElement.classList.remove("theme-switching");
    });
  };

  // Close search dropdown on outside click
  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (
        searchWrapperRef.current &&
        !searchWrapperRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  // Flat list of ALL widgets across all categories for global widget search
  const allWidgets = useMemo(
    () =>
      categories.flatMap((category) =>
        category.widgets.map((widget) => ({
          categoryId: category.id,
          categoryName: category.name,
          categoryShortName: category.shortName,
          widget,
        }))
      ),
    [categories]
  );

  const matchingWidgets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allWidgets;
    return allWidgets.filter(
      ({ widget, categoryName, categoryShortName }) =>
        widget.name.toLowerCase().includes(q) ||
        widget.text.toLowerCase().includes(q) ||
        categoryName.toLowerCase().includes(q) ||
        categoryShortName.toLowerCase().includes(q)
    );
  }, [allWidgets, searchQuery]);

  const handleSelectWidget = (categoryId: string, widgetId: string, enabled: boolean) => {
    if (!enabled) {
      toggleWidget(categoryId, widgetId, true);
    }
    setDropdownOpen(false);
    setSearchQuery("");
    setHighlightedWidgetId(widgetId);

    requestAnimationFrame(() => {
      const el = document.getElementById(`widget-${widgetId}`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    setTimeout(() => {
      setHighlightedWidgetId(null);
    }, 2000);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 sm:h-12 sm:flex-nowrap sm:py-0 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px]">
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="text-ink-3 transition-colors hover:text-ink"
          >
            {breadcrumb[0] ?? "Home"}
          </button>
          <ChevronRight className="size-3.5 text-ink-3" aria-hidden />
          <span className="font-semibold text-[#141470] dark:text-accent-ink">
            {breadcrumb[1] ?? "Dashboard V2"}
          </span>
        </nav>

        {/* Global Widget Search (Beautiful UI SearchList + GlideMenu pattern) */}
        <div ref={searchWrapperRef} className="relative order-3 w-full sm:order-2 sm:max-w-[420px]">
          <div className="flex h-8 w-full items-center gap-2 rounded-lg border border-line-strong bg-inset px-2.5 transition-colors focus-within:border-accent focus-within:bg-surface">
            <Search className="size-3.5 shrink-0 text-ink-3" aria-hidden />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setDropdownOpen(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setDropdownOpen(true);
              }}
              placeholder="Search anything..."
              aria-label="Search all widgets"
              className="min-w-0 flex-1 bg-transparent text-[13px] text-ink outline-none placeholder:text-ink-3"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery("")}
                className="flex size-5 items-center justify-center rounded-full text-ink-3 transition-colors hover:bg-hover-2 hover:text-ink"
              >
                <X className="size-3" />
              </button>
            )}
          </div>

          {dropdownOpen && (
            <div className="absolute left-0 right-0 top-10 z-50 overflow-hidden rounded-xl border border-line bg-surface shadow-overlay">
              <div className="flex items-center justify-between border-b border-line px-3 py-2 text-[11.5px] font-medium text-ink-2">
                <span>All Widgets ({matchingWidgets.length})</span>
                <span className="text-ink-3">Click to locate or enable</span>
              </div>

              {matchingWidgets.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-1 px-4 py-7 text-center">
                  <span className="text-[13px] font-medium text-ink">
                    No results found
                  </span>
                  <span className="text-[12px] text-ink-3">
                    No widgets match &ldquo;{searchQuery}&rdquo;
                  </span>
                </div>
              ) : (
                <div className="max-h-72 overflow-y-auto p-1.5">
                  <GlideMenu
                    className="flex flex-col gap-0.5"
                    highlightClassName="inset-x-0 rounded-[8px] bg-hover"
                  >
                    {matchingWidgets.map(({ categoryId, categoryShortName, widget }) => (
                      <div
                        key={`${categoryId}-${widget.id}`}
                        data-menu-row
                        className="relative z-10 flex items-center justify-between gap-2 rounded-[8px] px-2.5 py-2"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            handleSelectWidget(categoryId, widget.id, widget.enabled)
                          }
                          className="flex min-w-0 flex-1 flex-col text-left"
                        >
                          <span className="truncate text-[13px] font-medium text-ink">
                            {widget.name}
                          </span>
                          <span className="truncate text-[11.5px] text-ink-3">
                            {widget.text}
                          </span>
                        </button>

                        <div className="flex shrink-0 items-center gap-1.5">
                          <ValuePill tone="neutral">{categoryShortName}</ValuePill>
                          <button
                            type="button"
                            onClick={() =>
                              toggleWidget(categoryId, widget.id, !widget.enabled)
                            }
                            className={`rounded-full px-2 py-0.5 text-[11px] font-medium transition-colors ${
                              widget.enabled
                                ? "bg-green-tint text-green hover:opacity-80"
                                : "bg-field text-ink-3 hover:text-ink"
                            }`}
                          >
                            {widget.enabled ? "Active" : "Add"}
                          </button>
                        </div>
                      </div>
                    ))}
                  </GlideMenu>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Header Controls */}
        <div className="relative order-2 flex shrink-0 items-center gap-3 sm:order-3">
          {/* Theme toggle using Beautiful UI Switch */}
          <div className="hidden items-center gap-1.5 sm:flex" title="Toggle light / dark theme">
            <Sun className="size-3.5 text-ink-3" aria-hidden />
            <Switch
              checked={isDark}
              onChange={handleThemeToggle}
              label="Toggle dark mode"
            />
            <Moon className="size-3.5 text-ink-3" aria-hidden />
          </div>

          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-label="Notifications"
            className="relative flex size-8 items-center justify-center rounded-full text-ink-2 transition-colors hover:bg-hover hover:text-ink"
          >
            <Bell className="size-4" />
            <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-accent" />
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-10 z-50 w-64 rounded-xl border border-line bg-surface p-3 shadow-overlay">
              <p className="text-[12.5px] font-semibold text-ink">Posture Alerts</p>
              <p className="mt-1 text-[12px] text-ink-2">
                {allWidgets.filter((w) => w.widget.enabled).length} widgets active across{" "}
                {categories.length} dashboard categories.
              </p>
            </div>
          )}

          <div className="flex items-center gap-1.5 rounded-full border border-line bg-inset py-1 pl-1 pr-2.5">
            <span className="flex size-6 items-center justify-center rounded-full bg-[#141470] text-[11px] font-semibold text-white">
              AK
            </span>
            <span className="hidden text-[12.5px] font-medium text-ink sm:inline">
              AccuKnox
            </span>
            <ChevronDown className="size-3.5 text-ink-3" aria-hidden />
          </div>
        </div>
      </div>
    </header>
  );
}
