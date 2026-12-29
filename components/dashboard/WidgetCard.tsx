"use client";

import { X } from "lucide-react";
import type { DashboardWidget } from "@/types/dashboard";
import { DonutStatCard } from "@/components/widgets/DonutStatCard";
import { PartitionBarCard } from "@/components/widgets/PartitionBarCard";
import { EmptyGraphCard } from "@/components/widgets/EmptyGraphCard";
import { CustomWidgetCard } from "@/components/widgets/CustomWidgetCard";

interface WidgetCardProps {
  categoryId: string;
  categoryShortName: string;
  widget: DashboardWidget;
  isHighlighted?: boolean;
  onRemove: (categoryId: string, widgetId: string) => void;
}

export function WidgetCard({
  categoryId,
  categoryShortName,
  widget,
  isHighlighted,
  onRemove,
}: WidgetCardProps) {
  return (
    <article
      id={`widget-${widget.id}`}
      className={`group relative flex min-h-[212px] flex-col rounded-2xl bg-surface p-5 shadow-card transition-all duration-200 ${
        isHighlighted
          ? "ring-2 ring-accent ring-offset-2 ring-offset-canvas"
          : "hover:shadow-raised"
      }`}
    >
      <header className="mb-3 flex items-start justify-between gap-3">
        <h3 className="text-[13.5px] font-semibold leading-snug text-ink">
          {widget.name}
        </h3>
        <button
          type="button"
          onClick={() => onRemove(categoryId, widget.id)}
          aria-label={`Remove ${widget.name} from ${categoryShortName}`}
          title={`Remove ${widget.name}`}
          className="flex size-6 shrink-0 items-center justify-center rounded-full text-ink-3 transition-colors duration-150 hover:bg-hover-2 hover:text-ink"
        >
          <X className="size-3.5" />
        </button>
      </header>

      {widget.kind === "donut" && widget.segments ? (
        <DonutStatCard
          total={widget.total ?? 0}
          totalLabel={widget.totalLabel}
          segments={widget.segments}
        />
      ) : widget.kind === "partition-bar" && widget.segments ? (
        <PartitionBarCard
          total={widget.total ?? 0}
          totalLabel={widget.totalLabel}
          segments={widget.segments}
        />
      ) : widget.kind === "empty" ? (
        <EmptyGraphCard message={widget.text} />
      ) : (
        <CustomWidgetCard
          text={widget.text}
          categoryLabel={categoryShortName}
          isCustom={widget.isCustom}
        />
      )}
    </article>
  );
}
