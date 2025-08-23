import { ConnectionConfig, ClientConnectionConfig, ConnectionUpdatePolicy } from '@companion-app/shared/Model/Connections.js';
import { DataDatabase } from '../Data/Database.js';
export interface AddConnectionProps {
    versionId: string | null;
    updatePolicy: ConnectionUpdatePolicy;
    disabled: boolean;
    collectionId?: string;
    sortOrder?: number;
}
export declare class ConnectionConfigStore {
    #private;
    constructor(db: DataDatabase, afterSave: (connectionIds: string[], updateConnectionHost: boolean) => void);
    /**
     * Write the changes to the database, and perform any post-save hooks
     */
    commitChanges(connectionIds: string[], updateConnectionHost: boolean): void;
    getAllInstanceIds(): string[];
    getIdFromLabel(label: string): string | undefined;
    getConfigForId(connectionId: string): ConnectionConfig | undefined;
    /**
     * Add a new connection
     * Note: this does not persist the changes
     */
    addConnection(moduleType: string, label: string, product: string | undefined, props: AddConnectionProps): [id: string, config: ConnectionConfig];
    forgetConnection(id: string): void;
    exportAll(includeSecrets: boolean): Record<string, ConnectionConfig | undefined>;
    getPartialClientJson(): Record<string, ClientConnectionConfig>;
    getModuleVersionsMetrics(): Record<string, Record<string, number>>;
    /**
     *
     */
    makeLabelUnique(prefix: string, ignoreId?: string): string;
    moveConnection(collectionId: string | null, connectionId: string, dropIndex: number): boolean;
    cleanUnknownCollectionIds(validCollectionIds: Set<string>): void;
    findActiveUsagesOfModule(moduleId: string, versionId?: string): {
        connectionIds: string[];
        labels: string[];
    };
}
