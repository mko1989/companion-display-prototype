import type { UnparsedButtonStyle } from '@companion-app/shared/Model/StyleModel.js';
import type { Logger } from '../../../Log/Controller.js';
import type { ControlDependencies } from '../../ControlDependencies.js';
import type { ControlEntityListPoolButton } from '../../Entities/EntityListPoolButton.js';
export declare function parseVariablesInButtonStyle(logger: Logger, controlId: string, deps: ControlDependencies, entities: ControlEntityListPoolButton, style: UnparsedButtonStyle): ReadonlySet<string> | null;
