"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { WidgetCard } from "@/components/dashboard/WidgetCard";
import type { DashboardCategory } from "@/types/dashboard";

interface CategorySectionProps {
  category: DashboardCategory;
  searchQuery: string;
  highlightedWidgetId: string | null;
  onRemoveWidget: (categoryId: string, widgetId: string) => void;
  onAddWidgetClick: (categoryId: string) => void;
}

export function CategorySection({
  category,
  searchQuery,
  highlightedWidgetId,
  onRemoveWidget,
  onAddWidgetClick,
}: CategorySectionProps) {
  const q = searchQuery.trim().toLowerCase();

  const visibleWidgets = category.widgets.filter((widget) => {
    if (!widget.enabled) return false;
    if (!q) return true;
    return (
      widget.name.toLowerCase().includes(q) ||
      widget.text.toLowerCase().includes(q) ||
      category.name.toLowerCase().includes(q) ||
      category.shortName.toLowerCase().includes(q)
    );
  });

  // Hide optional sections like Ticket unless they have enabled/matching widgets
  if (!category.alwaysShowSection && visibleWidgets.length === 0) {
    return null;
  }

  // When searching, hide categories with 0 matching widgets so results stay crisp
  if (q && visibleWidgets.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby={`category-${category.id}`} className="flex flex-col gap-2.5">
      <h2
        id={`category-${category.id}`}
        className="text-[14px] font-bold tracking-tight text-ink"
      >
        {category.name}
      </h2>

      <div className="grid grid-cols-1 gap-4 rounded-2xl bg-inset/60 p-1.5 md:grid-cols-2 lg:grid-cols-3">
        {visibleWidgets.map((widget) => (
          <WidgetCard
            key={widget.id}
            categoryId={category.id}
            categoryShortName={category.shortName}
            widget={widget}
            isHighlighted={highlightedWidgetId === widget.id}
            onRemove={onRemoveWidget}
          />
        ))}

        {/* + Add Widget Card matching Page 1 */}
        <div className="flex min-h-[212px] items-center justify-center rounded-2xl border border-line bg-surface/85 p-5 shadow-hairline">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => onAddWidgetClick(category.id)}
            className="h-9 rounded-md px-4 text-[13px] font-medium text-ink-2 hover:text-ink"
          >
            <Plus className="size-3.5" aria-hidden />
            <span>Add Widget</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
