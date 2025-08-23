import type { BackupRulesConfig } from '@companion-app/shared/Model/UserConfigModel.js';
import type { AppInfo } from '../Registry.js';
import type { VariablesValues } from '../Variables/Values.js';
import type { ExportController } from './Export.js';
import type { DataDatabase } from '../Data/Database.js';
import type { DataUserConfig } from '../Data/UserConfig.js';
/**
 * BackupController handles scheduled backups of companion app data.
 */
export declare class BackupController {
    #private;
    /**
     * Create a new backup controller
     * @param appInfo Application information
     * @param db Database instance (for raw backups)
     * @param userConfig User configuration controller
     * @param variableValuesController Variable values controller
     * @param exportController Export controller
     */
    constructor(appInfo: AppInfo, db: DataDatabase, userConfig: DataUserConfig, variableValuesController: VariablesValues, exportController: ExportController);
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("../UI/TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        runBackupNow: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                ruleId: string;
            };
            output: void;
            meta: object;
        }>;
        deleteBackupFile: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                ruleId: string;
                filePath: string;
            };
            output: boolean;
            meta: object;
        }>;
        updateRuleField: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                ruleId: string;
                field: string;
                value: unknown;
            };
            output: boolean;
            meta: object;
        }>;
        createRule: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                name: string;
            };
            output: string;
            meta: object;
        }>;
        deleteRule: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                ruleId: string;
            };
            output: boolean;
            meta: object;
        }>;
        reorderRules: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                ruleId: string;
                targetId: string;
            };
            output: boolean;
            meta: object;
        }>;
    }>>;
    /**
     * Run a specific backup rule immediately
     * @param ruleId ID of the backup rule to run
     */
    private runBackupNow;
    /**
     * Initialize backup scheduler with user configuration
     * @param backupRules Backup rules configuration object
     */
    initializeWithConfig(backupRules: BackupRulesConfig[]): void;
    /**
     * Clean up old backups based on keep count
     * @param rule Backup rule configuration
     */
    private cleanupOldBackups;
    /**
     * Delete a backup file
     * @param ruleId ID of the backup rule that owns this backup
     * @param filePath Path to the backup file to delete
     * @returns Promise resolving to true if deletion was successful
     */
    deleteBackup(ruleId: string, filePath: string): Promise<boolean>;
    /**
     * Update a specific field in a backup rule
     * @param ruleId ID of the rule to update
     * @param field Field name to update
     * @param value New value for the field
     * @returns Promise resolving to true if update was successful
     */
    updateRuleField(ruleId: string, field: string, value: unknown): Promise<boolean>;
    /**
     * Create a new backup rule
     * @param name Name for the new backup rule
     * @returns Promise resolving to the new rule ID if creation was successful
     */
    createRule(name: string): Promise<string>;
    /**
     * Delete a backup rule
     * @param ruleId ID of the rule to delete
     * @returns Promise resolving to true if deletion was successful
     */
    deleteRule(ruleId: string): Promise<boolean>;
    /**
     * Reorder backup rules by moving one rule to another position
     * @param ruleId ID of the rule to move
     * @param targetId ID of the rule to move next to
     * @returns Promise<boolean> Success status
     */
    reorderRules(ruleId: string, targetId: string): Promise<boolean>;
}
