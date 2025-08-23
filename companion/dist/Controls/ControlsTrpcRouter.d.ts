import type { SomeControl } from './IControlFragments.js';
import type { InstanceDefinitions } from '../Instance/Definitions.js';
import type { ControlsController } from './Controller.js';
import type { PageController } from '../Page/Controller.js';
import type { Logger } from '../Log/Controller.js';
import type { ControlCommonEvents } from './ControlDependencies.js';
import type EventEmitter from 'node:events';
export declare function createControlsTrpcRouter(logger: Logger, controlsMap: Map<string, SomeControl<any>>, pageController: PageController, instanceDefinitions: InstanceDefinitions, controlEvents: EventEmitter<ControlCommonEvents>, controlsController: ControlsController): {
    importPreset: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            connectionId: string;
            presetId: string;
            location: unknown;
        };
        output: string | null;
        meta: object;
    }>;
    resetControl: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            location: unknown;
            newType?: string | undefined;
        };
        output: void;
        meta: object;
    }>;
    moveControl: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            fromLocation: unknown;
            toLocation: unknown;
        };
        output: boolean;
        meta: object;
    }>;
    copyControl: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            fromLocation: unknown;
            toLocation: unknown;
        };
        output: boolean;
        meta: object;
    }>;
    swapControl: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            fromLocation: unknown;
            toLocation: unknown;
        };
        output: boolean;
        meta: object;
    }>;
    hotPressControl: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            location: unknown;
            direction: boolean;
            surfaceId: string;
        };
        output: void;
        meta: object;
    }>;
    hotRotateControl: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            location: unknown;
            direction: boolean;
            surfaceId: string;
        };
        output: void;
        meta: object;
    }>;
    setStyleFields: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            styleFields: Record<string, any>;
        };
        output: boolean;
        meta: object;
    }>;
    setOptionsField: import("@trpc/server").TRPCMutationProcedure<{
        input: {
            controlId: string;
            key: string;
            value: any;
        };
        output: boolean;
        meta: object;
    }>;
};
