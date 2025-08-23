import z from 'zod';
import type { ExportFormat } from './ExportFormat.js';
import type { UserConfigGridSize } from './UserConfigModel.js';
export declare const zodClientResetSelection: z.ZodObject<{
    buttons: z.ZodBoolean;
    connections: z.ZodBoolean;
    surfaces: z.ZodBoolean;
    triggers: z.ZodBoolean;
    customVariables: z.ZodBoolean;
    userconfig: z.ZodBoolean;
}, z.z.core.$strip>;
export type ClientResetSelection = z.infer<typeof zodClientResetSelection>;
export interface ClientExportSelection {
    buttons: boolean;
    triggers: boolean;
    customVariables: boolean;
    connections: boolean;
    surfaces: boolean;
    format: ExportFormat;
    filename?: string;
}
export declare const zodClientImportSelection: z.ZodObject<{
    buttons: z.ZodBoolean;
    surfaces: z.ZodBoolean;
    triggers: z.ZodBoolean;
    customVariables: z.ZodBoolean;
}, z.z.core.$strip>;
export type ClientImportSelection = z.infer<typeof zodClientImportSelection>;
export interface ClientPageInfo {
    name: string;
    gridSize: UserConfigGridSize;
}
export interface ClientImportObjectInstance {
    label: string;
    instance_type: string;
    moduleVersionId: string | null;
    sortOrder?: number;
}
export interface ClientImportObject {
    type: 'page' | 'full';
    instances: Record<string, ClientImportObjectInstance>;
    controls: boolean;
    customVariables: boolean;
    surfaces: boolean;
    triggers: boolean | Record<string, {
        name: string;
    }>;
    oldPageNumber?: number;
    page?: ClientPageInfo;
    pages?: Record<number, ClientPageInfo>;
}
export type ConnectionRemappings = Record<string, string | undefined>;
//# sourceMappingURL=ImportExport.d.ts.map