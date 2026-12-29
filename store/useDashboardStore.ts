"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import initialDashboardData from "@/data/dashboard.json";
import type {
  DashboardCategory,
  DashboardConfig,
  DashboardWidget,
  TimeRangeOption,
} from "@/types/dashboard";

const defaultConfig = initialDashboardData as DashboardConfig;

function cloneDefaultCategories(): DashboardCategory[] {
  return structuredClone(defaultConfig.categories);
}

interface DashboardState {
  title: string;
  breadcrumb: string[];
  categories: DashboardCategory[];
  searchQuery: string;
  timeRange: TimeRangeOption;
  isDrawerOpen: boolean;
  activeDrawerCategoryId: string;
  highlightedWidgetId: string | null;
  lastRefreshedAt: string | null;

  setSearchQuery: (query: string) => void;
  setTimeRange: (range: TimeRangeOption) => void;
  openDrawer: (categoryId?: string) => void;
  closeDrawer: () => void;
  setActiveDrawerCategoryId: (categoryId: string) => void;
  setHighlightedWidgetId: (widgetId: string | null) => void;
  refreshDashboard: () => void;

  addWidget: (categoryId: string, name: string, text: string) => string;
  removeWidget: (categoryId: string, widgetId: string) => void;
  deleteCustomWidget: (categoryId: string, widgetId: string) => void;
  toggleWidget: (categoryId: string, widgetId: string, enabled?: boolean) => void;
  applyWidgetSelections: (selections: Record<string, boolean>) => void;
  resetDashboard: () => void;
}

export const useDashboardStore = create<DashboardState>()(
  persist(
    (set) => ({
      title: defaultConfig.title,
      breadcrumb: defaultConfig.breadcrumb,
      categories: cloneDefaultCategories(),
      searchQuery: "",
      timeRange: "Last 2 days",
      isDrawerOpen: false,
      activeDrawerCategoryId: defaultConfig.categories[0]?.id ?? "cspm",
      highlightedWidgetId: null,
      lastRefreshedAt: null,

      setSearchQuery: (searchQuery) => set({ searchQuery }),

      setTimeRange: (timeRange) => set({ timeRange }),

      openDrawer: (categoryId) =>
        set((state) => ({
          isDrawerOpen: true,
          activeDrawerCategoryId:
            categoryId ?? state.activeDrawerCategoryId ?? "cspm",
        })),

      closeDrawer: () => set({ isDrawerOpen: false }),

      setActiveDrawerCategoryId: (activeDrawerCategoryId) =>
        set({ activeDrawerCategoryId }),

      setHighlightedWidgetId: (highlightedWidgetId) =>
        set({ highlightedWidgetId }),

      refreshDashboard: () =>
        set({ lastRefreshedAt: new Date().toLocaleTimeString() }),

      addWidget: (categoryId, name, text) => {
        const trimmedName = name.trim();
        const trimmedText = text.trim();
        const newId = `custom-${Date.now()}-${Math.random()
          .toString(36)
          .slice(2, 7)}`;

        const newWidget: DashboardWidget = {
          id: newId,
          name: trimmedName,
          text: trimmedText || "Custom dashboard widget",
          enabled: true,
          kind: "text",
          isCustom: true,
        };

        set((state) => ({
          categories: state.categories.map((cat) =>
            cat.id === categoryId
              ? { ...cat, widgets: [...cat.widgets, newWidget] }
              : cat
          ),
        }));

        return newId;
      },

      removeWidget: (categoryId, widgetId) =>
        set((state) => ({
          categories: state.categories.map((cat) =>
            cat.id === categoryId
              ? {
                  ...cat,
                  widgets: cat.widgets.map((widget) =>
                    widget.id === widgetId
                      ? { ...widget, enabled: false }
                      : widget
                  ),
                }
              : cat
          ),
        })),

      deleteCustomWidget: (categoryId, widgetId) =>
        set((state) => ({
          categories: state.categories.map((cat) =>
            cat.id === categoryId
              ? {
                  ...cat,
                  widgets: cat.widgets.filter(
                    (widget) => !(widget.id === widgetId && widget.isCustom)
                  ),
                }
              : cat
          ),
        })),

      toggleWidget: (categoryId, widgetId, enabled) =>
        set((state) => ({
          categories: state.categories.map((cat) =>
            cat.id === categoryId
              ? {
                  ...cat,
                  widgets: cat.widgets.map((widget) =>
                    widget.id === widgetId
                      ? {
                          ...widget,
                          enabled:
                            typeof enabled === "boolean"
                              ? enabled
                              : !widget.enabled,
                        }
                      : widget
                  ),
                }
              : cat
          ),
        })),

      applyWidgetSelections: (selections) =>
        set((state) => ({
          categories: state.categories.map((cat) => ({
            ...cat,
            widgets: cat.widgets.map((widget) => {
              const key = `${cat.id}:${widget.id}`;
              return key in selections
                ? { ...widget, enabled: selections[key] }
                : widget;
            }),
          })),
          isDrawerOpen: false,
        })),

      resetDashboard: () =>
        set({
          categories: cloneDefaultCategories(),
          searchQuery: "",
          timeRange: "Last 2 days",
          highlightedWidgetId: null,
        }),
    }),
    {
      name: "cnapp-dashboard-store-v1",
      skipHydration: true,
      partialize: (state) => ({
        categories: state.categories,
        timeRange: state.timeRange,
      }),
    }
  )
);
