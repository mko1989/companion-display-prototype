import type { ControlLocation, WrappedImage } from '@companion-app/shared/Model/Common.js';
import z from 'zod';
import EventEmitter from 'node:events';
import type { GraphicsController } from '../Graphics/Controller.js';
import type { IPageStore } from '../Page/Store.js';
import type { ControlsController } from '../Controls/Controller.js';
import type { ControlCommonEvents } from '../Controls/ControlDependencies.js';
export declare const zodLocation: z.ZodSchema<ControlLocation>;
/**
 * The class that manages button preview generation/relay for interfaces
 *
 * @author Håkon Nessjøen <haakon@bitfocus.io>
 * @author Keith Rocheck <keith.rocheck@gmail.com>
 * @author William Viker <william@bitfocus.io>
 * @author Julian Waller <me@julusian.co.uk>
 * @since 1.0.9
 * @copyright 2022 Bitfocus AS
 * @license
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for Companion along with
 * this program.
 */
export declare class PreviewGraphics {
    #private;
    constructor(graphicsController: GraphicsController, pageStore: IPageStore, controlsController: ControlsController, controlEvents: EventEmitter<ControlCommonEvents>);
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("../UI/TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        location: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: {
                location: unknown;
            };
            output: AsyncIterable<WrappedImage, void, any>;
            meta: object;
        }>;
        controlId: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: {
                controlId: string;
            };
            output: AsyncIterable<string | null, void, any>;
            meta: object;
        }>;
        preset: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: {
                connectionId: string;
                presetId: string;
            };
            output: AsyncIterable<string | null, void, any>;
            meta: object;
        }>;
        reference: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: {
                controlId: string;
                options: {
                    [x: string]: any;
                };
            };
            output: AsyncIterable<string | null, void, any>;
            meta: object;
        }>;
    }>>;
    onControlIdsLocationChanged(controlIds: string[]): void;
    onVariablesChanged(allChangedSet: Set<string>, fromControlId: string | null): void;
}
