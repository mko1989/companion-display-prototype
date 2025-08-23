export interface DisplayWidgetModel {
    id: string;
    type: string;
    x: number;
    y: number;
    w: number;
    h: number;
    config: Record<string, unknown>;
}
export interface DisplayModel {
    id: string;
    name: string;
    description?: string;
    isShared: boolean;
    shareId?: string;
    theme?: string;
    viewport?: {
        width?: number;
        height?: number;
    } | null;
    backgroundColor?: string;
    widgets: DisplayWidgetModel[];
}
export interface DisplaySummaryModel {
    id: string;
    name: string;
    isShared: boolean;
    shareId?: string;
}
//# sourceMappingURL=Display.d.ts.map