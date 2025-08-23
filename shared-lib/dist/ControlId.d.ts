import { ActionSetId } from './Model/ActionModel.js';
import type { ControlLocation } from './Model/Common.js';
/**
 * Present a location as a string
 */
export declare function formatLocation(location: ControlLocation): string;
/**
 * Convert old bank index to xy
 */
export declare function oldBankIndexToXY(bank: number): [number, number] | null;
/**

/**
 * Combine xy values into old bank index
 */
export declare function xyToOldBankIndex(x: number, y: number): number | null;
/**
 * Create full bank control id
 */
export declare function CreateBankControlId(id: string): string;
/**
 * Create full trigger control id
 */
export declare function CreateTriggerControlId(triggerId: string): string;
/**
 * Create preset control id
 */
export declare function CreatePresetControlId(connectionId: string, presetId: string): string;
export interface ParsedControlIdBank {
    type: 'bank';
    control: string;
}
export interface ParsedControlIdTrigger {
    type: 'trigger';
    trigger: string;
}
export interface ParsedControlIdPreset {
    type: 'preset';
    connectionId: string;
    presetId: string;
}
export type ParsedControlIdType = ParsedControlIdBank | ParsedControlIdTrigger | ParsedControlIdPreset;
/**
 * Parse a controlId
 */
export declare function ParseControlId(controlId: string): ParsedControlIdType | undefined;
export declare function validateActionSetId(setId: ActionSetId): ActionSetId | undefined;
//# sourceMappingURL=ControlId.d.ts.map