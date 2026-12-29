export type WidgetKind = "donut" | "partition-bar" | "empty" | "text";

export interface ChartSegment {
  label: string;
  value: number;
  color: string;
}

export interface DashboardWidget {
  id: string;
  name: string;
  text: string;
  enabled: boolean;
  kind: WidgetKind;
  isCustom?: boolean;
  total?: number;
  totalLabel?: string;
  segments?: ChartSegment[];
}

export interface DashboardCategory {
  id: string;
  name: string;
  shortName: string;
  /** Whether the section remains visible even when 0 widgets are enabled */
  alwaysShowSection?: boolean;
  widgets: DashboardWidget[];
}

export interface DashboardConfig {
  title: string;
  breadcrumb: string[];
  categories: DashboardCategory[];
}

export type TimeRangeOption = "Last 2 days" | "Last 7 days" | "Last 30 days";
