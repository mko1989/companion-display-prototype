import type express from 'express';
import type { ExportFullv6 } from '@companion-app/shared/Model/ExportModel.js';
import type { AppInfo } from '../Registry.js';
import type { ClientExportSelection } from '@companion-app/shared/Model/ImportExport.js';
import type { InstanceController } from '../Instance/Controller.js';
import type { DataUserConfig } from '../Data/UserConfig.js';
import type { VariablesController } from '../Variables/Controller.js';
import type { ControlsController } from '../Controls/Controller.js';
import type { IPageStore } from '../Page/Store.js';
import type { SurfaceController } from '../Surface/Controller.js';
export declare class ExportController {
    #private;
    constructor(appInfo: AppInfo, apiRouter: express.Router, controls: ControlsController, instance: InstanceController, pageStore: IPageStore, surfaces: SurfaceController, userconfig: DataUserConfig, variablesController: VariablesController);
    generateCustomExport(config: ClientExportSelection | null): ExportFullv6;
}
