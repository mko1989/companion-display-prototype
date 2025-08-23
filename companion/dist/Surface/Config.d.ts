import type { SurfaceConfig, SurfacePanelConfig } from '@companion-app/shared/Model/Surfaces.js';
import type { SurfacePanel } from './Types.js';
import type { UserConfigGridSize } from '@companion-app/shared/Model/UserConfigModel.js';
export declare const PanelDefaults: SurfacePanelConfig;
export declare function createOrSanitizeSurfaceHandlerConfig(integrationType: string, panel: SurfacePanel, existingConfig: SurfaceConfig | undefined, gridSize: UserConfigGridSize): SurfaceConfig;
