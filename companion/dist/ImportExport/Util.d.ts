import type { ExportFormat } from '@companion-app/shared/Model/ExportFormat.js';
import type { SomeExportv6 } from '@companion-app/shared/Model/ExportModel.js';
import type { Logger } from 'winston';
export interface StringifiedExportData {
    data: string | Buffer;
    contentType: string;
    asciiFilename: string;
    utf8Filename: string;
}
export declare function stringifyExport(logger: Logger, data: SomeExportv6, filename: string, format: ExportFormat | undefined): Promise<StringifiedExportData | null>;
/**
 * Compute a Content-Disposition header specifying an attachment with the
 * given filename.
 */
export declare function formatAttachmentFilename(filename: string): {
    asciiFilename: string;
    utf8Filename: string;
};
