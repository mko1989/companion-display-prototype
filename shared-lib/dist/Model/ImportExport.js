import z from 'zod';
export const zodClientResetSelection = z.object({
    buttons: z.boolean(),
    connections: z.boolean(),
    surfaces: z.boolean(),
    triggers: z.boolean(),
    customVariables: z.boolean(),
    userconfig: z.boolean(),
});
export const zodClientImportSelection = z.object({
    buttons: z.boolean(),
    surfaces: z.boolean(),
    triggers: z.boolean(),
    customVariables: z.boolean(),
});
//# sourceMappingURL=ImportExport.js.map