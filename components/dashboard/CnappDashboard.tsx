"use client";

import { useEffect } from "react";
import { Search } from "lucide-react";
import { TopNavbar } from "@/components/dashboard/TopNavbar";
import { DashboardToolbar } from "@/components/dashboard/DashboardToolbar";
import { CategorySection } from "@/components/dashboard/CategorySection";
import { AddWidgetDrawer } from "@/components/dashboard/AddWidgetDrawer";
import { Button } from "@/components/atoms/Button";
import { useDashboardStore } from "@/store/useDashboardStore";

export function CnappDashboard() {
  useEffect(() => {
    void useDashboardStore.persist.rehydrate();
  }, []);

  const {
    categories,
    searchQuery,
    setSearchQuery,
    highlightedWidgetId,
    removeWidget,
    openDrawer,
  } = useDashboardStore();

  const q = searchQuery.trim().toLowerCase();
  const hasAnySearchMatch =
    !q ||
    categories.some((cat) =>
      cat.widgets.some(
        (w) =>
          w.enabled &&
          (w.name.toLowerCase().includes(q) ||
            w.text.toLowerCase().includes(q) ||
            cat.name.toLowerCase().includes(q) ||
            cat.shortName.toLowerCase().includes(q))
      )
    );

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <TopNavbar />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 pb-12 sm:px-6 lg:px-8">
        <DashboardToolbar />

        {!hasAnySearchMatch ? (
          <div className="mt-4 flex flex-col items-center justify-center gap-3 rounded-2xl border border-line bg-surface px-6 py-16 text-center shadow-card">
            <span className="flex size-10 items-center justify-center rounded-xl bg-inset text-ink-3 shadow-hairline">
              <Search className="size-4" />
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="text-[15px] font-semibold text-ink">
                No matching widgets on dashboard
              </h2>
              <p className="text-[13px] text-ink-2">
                No active widgets matched &ldquo;{searchQuery}&rdquo;. Clear the search or
                check the search dropdown to enable hidden widgets.
              </p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setSearchQuery("")}
              className="mt-1 rounded-md"
            >
              Clear Search
            </Button>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {categories.map((category) => (
              <CategorySection
                key={category.id}
                category={category}
                searchQuery={searchQuery}
                highlightedWidgetId={highlightedWidgetId}
                onRemoveWidget={removeWidget}
                onAddWidgetClick={(catId) => openDrawer(catId)}
              />
            ))}
          </div>
        )}
      </main>

      <AddWidgetDrawer />
    </div>
  );
}
