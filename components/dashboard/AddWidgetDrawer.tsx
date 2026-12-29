"use client";

import { useState } from "react";
import { Plus, Search, Trash2, X } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { ValuePill } from "@/components/atoms/ValuePill";
import GlideMenu from "@/components/primitives/GlideMenu";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { useDashboardStore } from "@/store/useDashboardStore";

/**
 * Right-side slide-over drawer modeled on 21st.dev Sheet / Drawer
 * + Beautiful UI controls. Supports:
 * 1. Switching between category tabs (CSPM, CWPP, Image, Ticket)
 * 2. Checking / unchecking widgets in the selected category (Confirm / Cancel)
 * 3. Creating a new widget (Widget Name + Widget Text) directly in the category
 */
export function AddWidgetDrawer() {
  const {
    isDrawerOpen,
    closeDrawer,
    categories,
    activeDrawerCategoryId,
    setActiveDrawerCategoryId,
    addWidget,
    deleteCustomWidget,
    applyWidgetSelections,
  } = useDashboardStore();

  // Track draft checkbox overrides keyed by `${categoryId}:${widgetId}`
  // while the drawer is open, resetting cleanly when closed/confirmed.
  const [draftOverrides, setDraftOverrides] = useState<Record<string, boolean>>({});
  const [drawerSearch, setDrawerSearch] = useState("");
  const [newWidgetName, setNewWidgetName] = useState("");
  const [newWidgetText, setNewWidgetText] = useState("");
  const [formError, setFormError] = useState("");

  if (!isDrawerOpen) return null;

  const activeCategory =
    categories.find((c) => c.id === activeDrawerCategoryId) ?? categories[0];

  const isWidgetChecked = (categoryId: string, widgetId: string, fallback: boolean) => {
    const key = `${categoryId}:${widgetId}`;
    return key in draftOverrides ? draftOverrides[key] : fallback;
  };

  const handleToggleDraft = (categoryId: string, widgetId: string, current: boolean) => {
    const key = `${categoryId}:${widgetId}`;
    setDraftOverrides((prev) => ({
      ...prev,
      [key]: !current,
    }));
  };

  const handleCreateWidget = () => {
    if (!newWidgetName.trim()) {
      setFormError("Please enter a widget name.");
      return;
    }
    if (!newWidgetText.trim()) {
      setFormError("Please enter widget text.");
      return;
    }

    const createdId = addWidget(
      activeCategory.id,
      newWidgetName.trim(),
      newWidgetText.trim()
    );
    setDraftOverrides((prev) => ({
      ...prev,
      [`${activeCategory.id}:${createdId}`]: true,
    }));
    setNewWidgetName("");
    setNewWidgetText("");
    setFormError("");
  };

  const handleCancel = () => {
    setDraftOverrides({});
    setDrawerSearch("");
    setNewWidgetName("");
    setNewWidgetText("");
    setFormError("");
    closeDrawer();
  };

  const handleConfirm = () => {
    const nextSelections = { ...draftOverrides };

    // If the user filled out a new widget in the inputs and clicked Confirm directly,
    // create it automatically so no input is lost.
    if (newWidgetName.trim() || newWidgetText.trim()) {
      if (!newWidgetName.trim() || !newWidgetText.trim()) {
        setFormError("Enter both widget name and widget text, or clear them before confirming.");
        return;
      }
      const createdId = addWidget(
        activeCategory.id,
        newWidgetName.trim(),
        newWidgetText.trim()
      );
      nextSelections[`${activeCategory.id}:${createdId}`] = true;
    }

    applyWidgetSelections(nextSelections);
    setDraftOverrides({});
    setDrawerSearch("");
    setNewWidgetName("");
    setNewWidgetText("");
    setFormError("");
  };

  const filteredCategoryWidgets = activeCategory.widgets.filter((widget) => {
    const q = drawerSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      widget.name.toLowerCase().includes(q) ||
      widget.text.toLowerCase().includes(q)
    );
  });

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-widget-drawer-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[1px] transition-opacity"
        onClick={handleCancel}
        aria-hidden
      />

      {/* Slide-over Sheet */}
      <aside
        className="relative z-10 flex h-full w-full max-w-[560px] flex-col bg-surface shadow-overlay"
        style={{ animation: "fade-in 180ms ease-out both" }}
      >
        {/* Top Navy Header matching PDF Page 2 & 3 */}
        <div className="flex items-center justify-between bg-[#141470] px-5 py-3.5 text-white">
          <h2 id="add-widget-drawer-title" className="text-[14.5px] font-semibold">
            Add Widget
          </h2>
          <button
            type="button"
            onClick={handleCancel}
            aria-label="Close Add Widget panel"
            className="flex size-7 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/15 hover:text-white"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 py-4">
          <p className="text-[13.5px] text-ink-2">
            Personalise your dashboard by adding the following widget
          </p>

          {/* Category Tabs (CSPM, CWPP, Image, Ticket) */}
          <div
            className="mt-3 flex items-center gap-6 border-b border-line"
            role="tablist"
            aria-label="Widget categories"
          >
            {categories.map((category) => {
              const isActive = category.id === activeCategory.id;
              return (
                <button
                  key={category.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => {
                    setActiveDrawerCategoryId(category.id);
                    setFormError("");
                  }}
                  className={`relative pb-2.5 text-[13px] font-medium transition-colors ${
                    isActive
                      ? "font-semibold text-[#141470] dark:text-accent-ink"
                      : "text-ink-3 hover:text-ink"
                  }`}
                >
                  {category.shortName}
                  {isActive && (
                    <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#141470] dark:bg-accent" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Search inside category widget list */}
          <div className="mt-4 flex items-center gap-2 rounded-lg border border-line bg-inset px-2.5 py-1.5">
            <Search className="size-3.5 shrink-0 text-ink-3" aria-hidden />
            <input
              type="text"
              value={drawerSearch}
              onChange={(e) => setDrawerSearch(e.target.value)}
              placeholder={`Search ${activeCategory.shortName} widgets...`}
              aria-label={`Search ${activeCategory.shortName} widgets`}
              className="min-w-0 flex-1 bg-transparent text-[13px] text-ink outline-none placeholder:text-ink-3"
            />
          </div>

          {/* Category Widget Checkboxes */}
          <div className="mt-3">
            <GlideMenu
              className="flex flex-col gap-2"
              highlightClassName="inset-x-0 rounded-lg bg-hover/60"
            >
              {filteredCategoryWidgets.length === 0 ? (
                <p className="rounded-lg border border-dashed border-line px-3 py-4 text-center text-[12.5px] text-ink-3">
                  No widgets match your filter in {activeCategory.shortName}.
                </p>
              ) : (
                filteredCategoryWidgets.map((widget) => {
                  const checked = isWidgetChecked(
                    activeCategory.id,
                    widget.id,
                    widget.enabled
                  );
                  return (
                    <div
                      key={widget.id}
                      data-menu-row
                      className="relative z-10 flex items-center justify-between gap-3 rounded-lg border border-line bg-surface/80 px-3 py-2.5 transition-colors"
                    >
                      <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5">
                        <Checkbox
                          checked={checked}
                          onCheckedChange={() =>
                            handleToggleDraft(activeCategory.id, widget.id, checked)
                          }
                        />
                        <span className="truncate text-[13px] font-medium text-[#141470] dark:text-ink">
                          {widget.name}
                        </span>
                        {widget.isCustom && (
                          <ValuePill tone="accent">Custom</ValuePill>
                        )}
                      </label>

                      {widget.isCustom && (
                        <button
                          type="button"
                          onClick={() =>
                            deleteCustomWidget(activeCategory.id, widget.id)
                          }
                          aria-label={`Delete ${widget.name}`}
                          title="Delete custom widget"
                          className="flex size-7 shrink-0 items-center justify-center rounded-md text-ink-3 transition-colors hover:bg-red-tint hover:text-red"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      )}
                    </div>
                  );
                })
              )}
            </GlideMenu>
          </div>

          {/* Add New Widget Form (Name + Text) */}
          <div className="mt-6 rounded-xl border border-line bg-inset/70 p-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-[13px] font-semibold text-ink">
                Create New Widget in {activeCategory.shortName}
              </h3>
              <ValuePill tone="neutral">{activeCategory.name}</ValuePill>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="new-widget-name"
                  className="text-[12px] font-medium text-ink-2"
                >
                  Widget Name
                </label>
                <Input
                  id="new-widget-name"
                  value={newWidgetName}
                  onChange={(e) => {
                    setNewWidgetName(e.target.value);
                    if (formError) setFormError("");
                  }}
                  placeholder="e.g. Kubernetes Cluster Compliance"
                  className="h-9 bg-surface text-[13px]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="new-widget-text"
                  className="text-[12px] font-medium text-ink-2"
                >
                  Widget Text
                </label>
                <textarea
                  id="new-widget-text"
                  rows={3}
                  value={newWidgetText}
                  onChange={(e) => {
                    setNewWidgetText(e.target.value);
                    if (formError) setFormError("");
                  }}
                  placeholder="Enter widget text, summary, or status details..."
                  className="w-full rounded-lg border border-input bg-surface px-2.5 py-2 text-[13px] text-ink outline-none transition-colors placeholder:text-ink-3 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                />
              </div>

              {formError && (
                <p className="text-[12px] font-medium text-red" role="alert">
                  {formError}
                </p>
              )}

              <div className="flex justify-end">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={handleCreateWidget}
                  className="h-8 rounded-md px-3 text-[12.5px]"
                >
                  <Plus className="size-3.5" aria-hidden />
                  <span>Add to {activeCategory.shortName}</span>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Footer matching PDF Pages 2 & 3 */}
        <footer className="flex items-center justify-end gap-2.5 border-t border-line bg-surface px-5 py-3.5">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={handleCancel}
            className="h-9 rounded-md border border-[#141470]/40 px-5 text-[13px] text-[#141470] dark:border-line-strong dark:text-ink"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={handleConfirm}
            className="h-9 rounded-md bg-[#141470] px-5 text-[13px] text-white hover:bg-[#141470]/90 dark:bg-accent dark:text-white"
          >
            Confirm
          </Button>
        </footer>
      </aside>
    </div>
  );
}
