import type { UserConfigModel } from '@companion-app/shared/Model/UserConfigModel.js';
import { EventEmitter } from 'events';
import type { DataDatabase } from './Database.js';
export interface DataUserConfigEvents {
    keyChanged: [key: keyof UserConfigModel, value: any, checkControlsInBounds: boolean];
}
/**
 * The class that manages the applications's user configurable settings
 *
 * @author Håkon Nessjøen <haakon@bitfocus.io>
 * @author Keith Rocheck <keith.rocheck@gmail.com>
 * @author William Viker <william@bitfocus.io>
 * @author Julian Waller <me@julusian.co.uk>
 * @since 1.1.0
 * @copyright 2022 Bitfocus AS
 * @license
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for Companion along with
 * this program.
 */
export declare class DataUserConfig extends EventEmitter<DataUserConfigEvents> {
    #private;
    /**
     * The defaults for the user config fields
     */
    static Defaults: UserConfigModel;
    constructor(db: DataDatabase);
    createTrpcRouter(): import("@trpc/server/unstable-core-do-not-import").BuiltRouter<{
        ctx: import("../UI/TRPC.js").TrpcContext;
        meta: object;
        errorShape: import("@trpc/server/unstable-core-do-not-import").DefaultErrorShape;
        transformer: false;
    }, import("@trpc/server/unstable-core-do-not-import").DecorateCreateRouterOptions<{
        sslCertificateCreate: import("@trpc/server").TRPCMutationProcedure<{
            input: void;
            output: void;
            meta: object;
        }>;
        sslCertificateDelete: import("@trpc/server").TRPCMutationProcedure<{
            input: void;
            output: void;
            meta: object;
        }>;
        sslCertificateRenew: import("@trpc/server").TRPCMutationProcedure<{
            input: void;
            output: void;
            meta: object;
        }>;
        getConfig: import("@trpc/server").TRPCQueryProcedure<{
            input: void;
            output: UserConfigModel;
            meta: object;
        }>;
        watchConfig: import("@trpc/server").TRPCSubscriptionProcedure<{
            input: void;
            output: AsyncIterable<{
                type: "init";
                config: UserConfigModel;
                key?: undefined;
                value?: undefined;
            } | {
                type: "key";
                key: keyof UserConfigModel;
                value: any;
                config?: undefined;
            }, void, any>;
            meta: object;
        }>;
        setConfigKey: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                key: "setup_wizard" | "page_direction_flipped" | "page_plusminus" | "remove_topbar" | "xkeys_enable" | "elgato_plugin_enable" | "usb_hotplug" | "loupedeck_enable" | "mirabox_streamdock_enable" | "contour_shuttle_enable" | "vec_footpedal_enable" | "blackmagic_controller_enable" | "mystrix_enable" | "logitech_mx_console_enable" | "pin_enable" | "link_lockouts" | "pin" | "pin_timeout" | "http_api_enabled" | "http_legacy_api_enabled" | "tcp_enabled" | "tcp_listen_port" | "tcp_legacy_api_enabled" | "udp_enabled" | "udp_listen_port" | "udp_legacy_api_enabled" | "osc_enabled" | "osc_listen_port" | "osc_legacy_api_enabled" | "rosstalk_enabled" | "emberplus_enabled" | "videohub_panel_enabled" | "artnet_enabled" | "artnet_universe" | "artnet_channel" | "https_enabled" | "https_port" | "https_cert_type" | "https_self_cn" | "https_self_expiry" | "https_self_cert" | "https_self_cert_created" | "https_self_cert_cn" | "https_self_cert_expiry" | "https_self_cert_private" | "https_self_cert_public" | "https_ext_private_key" | "https_ext_certificate" | "https_ext_chain" | "admin_lockout" | "admin_timeout" | "admin_password" | "gridSize" | "gridSizeInlineGrow" | "gridSizePromptGrow" | "installName" | "default_export_filename" | "discoveryEnabled" | "backups";
                value: any;
            };
            output: void;
            meta: object;
        }>;
        setConfigKeys: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                values: Record<string, any>;
            };
            output: void;
            meta: object;
        }>;
        resetConfigKey: import("@trpc/server").TRPCMutationProcedure<{
            input: {
                key: "setup_wizard" | "page_direction_flipped" | "page_plusminus" | "remove_topbar" | "xkeys_enable" | "elgato_plugin_enable" | "usb_hotplug" | "loupedeck_enable" | "mirabox_streamdock_enable" | "contour_shuttle_enable" | "vec_footpedal_enable" | "blackmagic_controller_enable" | "mystrix_enable" | "logitech_mx_console_enable" | "pin_enable" | "link_lockouts" | "pin" | "pin_timeout" | "http_api_enabled" | "http_legacy_api_enabled" | "tcp_enabled" | "tcp_listen_port" | "tcp_legacy_api_enabled" | "udp_enabled" | "udp_listen_port" | "udp_legacy_api_enabled" | "osc_enabled" | "osc_listen_port" | "osc_legacy_api_enabled" | "rosstalk_enabled" | "emberplus_enabled" | "videohub_panel_enabled" | "artnet_enabled" | "artnet_universe" | "artnet_channel" | "https_enabled" | "https_port" | "https_cert_type" | "https_self_cn" | "https_self_expiry" | "https_self_cert" | "https_self_cert_created" | "https_self_cert_cn" | "https_self_cert_expiry" | "https_self_cert_private" | "https_self_cert_public" | "https_ext_private_key" | "https_ext_certificate" | "https_ext_chain" | "admin_lockout" | "admin_timeout" | "admin_password" | "gridSize" | "gridSizeInlineGrow" | "gridSizePromptGrow" | "installName" | "default_export_filename" | "discoveryEnabled" | "backups";
            };
            output: void;
            meta: object;
        }>;
    }>>;
    /**
     * Generate a self-signed SSL certificate
     */
    private createSslCertificate;
    /**
     * Delete a stored self-signed SSL certificate
     */
    private deleteSslCertificate;
    /**
     * Get a specific use config setting
     * @param key
     * @param [clone = false] - <code>true</code> if a clone is needed instead of a link
     * @returns the config value
     */
    getKey(key: keyof UserConfigModel, clone?: boolean): any;
    /**
     * Try to renew a stored self-signed SSL certificate
     * @access protected
     */
    private renewSslCertificate;
    /**
     * Reset the user config to the default
     */
    reset(): void;
    /**
     * Reset a user config to its default
     * @param key - the key to reset
     */
    resetKey(key: keyof UserConfigModel): void;
    /**
     * Save/update a key/value pair to the user config
     * @param key - the key to save under
     * @param value - the object to save
     * @param save - <code>false</code> if a DB save is not necessary
     */
    setKey(key: keyof UserConfigModel, value: any, save?: boolean): void;
    /**
     * Save/update a key/value pair to the user config, without checking for blocked keys
     * @param key - the key to save under
     * @param value - the object to save
     * @param save - <code>false</code> if a DB save is not necessary
     */
    setKeyUnchecked(key: keyof UserConfigModel, value: any, save?: boolean): void;
    /**
     * Save/update multiple key/value pairs to the user config
     * @param objects - the key/value pairs
     */
    setKeys(objects: Record<string, any>): void;
    updateBindIp(bindIp: string): void;
}
