import type { GridSize, SurfaceRotation } from '@companion-app/shared/Model/Surfaces.js';
/**
 * Convert a coordinate to surface index
 */
export declare function convertXYToIndexForPanel(x: number, y: number, gridSize: GridSize): number | null;
/**
 * Convert a surface index to coordinates
 */
export declare function convertPanelIndexToXY(index: number, gridSize: GridSize): [x: number, y: number] | null;
/**
 * Rotate a coordinate
 */
export declare function rotateXYForPanel(x: number, y: number, gridSize: GridSize, rotation: SurfaceRotation): [number, number];
/**
 * Unrotate a coordinate
 */
export declare function unrotateXYForPanel(x: number, y: number, gridSize: GridSize, rotation: SurfaceRotation): [number, number];
