export interface CloudControllerState {
    uuid: string;
    authenticating: boolean;
    authenticated: boolean;
    authenticatedAs: string | undefined;
    ping: boolean;
    regions: string[];
    error: null | string;
    cloudActive: boolean;
    canActivate: boolean;
}
export interface CloudRegionState {
    connected: boolean;
    enabled: boolean;
    error: string | null;
    name: string;
    pingResults: number;
}
//# sourceMappingURL=Cloud.d.ts.map