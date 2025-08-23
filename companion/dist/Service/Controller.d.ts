import { ServiceArtnet } from './Artnet.js';
import { ServiceBonjourDiscovery } from './BonjourDiscovery.js';
import { ServiceElgatoPlugin } from './ElgatoPlugin.js';
import { ServiceEmberPlus } from './EmberPlus.js';
import { ServiceHttpApi } from './HttpApi.js';
import { ServiceHttps } from './Https.js';
import { ServiceOscListener } from './OscListener.js';
import { ServiceOscSender } from './OscSender.js';
import { ServiceRosstalk } from './Rosstalk.js';
import { ServiceSatelliteTcp } from './SatelliteTcp.js';
import { ServiceSurfaceDiscovery } from './SurfaceDiscovery.js';
import { ServiceTcp } from './Tcp.js';
import { ServiceUdp } from './Udp.js';
import { ServiceVideohubPanel } from './VideohubPanel.js';
import type { UIHandler } from '../UI/Handler.js';
import { ServiceSatelliteWebsocket } from './SatelliteWebsocket.js';
import type { EventEmitter } from 'events';
import type { ControlCommonEvents } from '../Controls/ControlDependencies.js';
import type { ServiceApi } from './ServiceApi.js';
import type { DataUserConfig } from '../Data/UserConfig.js';
import type { ControlLocation } from '@companion-app/shared/Model/Common.js';
import type { ImageResult } from '../Graphics/ImageResult.js';
import type { SurfaceController } from '../Surface/Controller.js';
import type { IPageStore } from '../Page/Store.js';
import type { InstanceController } from '../Instance/Controller.js';
import type { UIExpress } from '../UI/Express.js';
/**
 * Class that manages all of the services.
 *
 * @author Håkon Nessjøen <haakon@bitfocus.io>
 * @author Keith Rocheck <keith.rocheck@gmail.com>
 * @author William Viker <william@bitfocus.io>
 * @author Julian Waller <me@julusian.co.uk>
 * @since 2.3.0
 * @copyright 2022 Bitfocus AS
 * @license
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for Companion along with
 * this program.
 */
export declare class ServiceController {
    readonly httpApi: ServiceHttpApi;
    readonly https: ServiceHttps;
    readonly oscSender: ServiceOscSender;
    readonly oscListener: ServiceOscListener;
    readonly tcp: ServiceTcp;
    readonly udp: ServiceUdp;
    readonly emberplus: ServiceEmberPlus;
    readonly artnet: ServiceArtnet;
    readonly rosstalk: ServiceRosstalk;
    readonly satelliteTcp: ServiceSatelliteTcp;
    readonly satelliteWebsocket: ServiceSatelliteWebsocket;
    readonly elgatoPlugin: ServiceElgatoPlugin;
    readonly videohubPanel: ServiceVideohubPanel;
    readonly bonjourDiscovery: ServiceBonjourDiscovery;
    readonly surfaceDiscovery: ServiceSurfaceDiscovery;
    constructor(serviceApi: ServiceApi, userconfig: DataUserConfig, oscSender: ServiceOscSender, controlEvents: EventEmitter<ControlCommonEvents>, surfaceController: SurfaceController, pageStore: IPageStore, instanceController: InstanceController, io: UIHandler, express: UIExpress);
    onButtonDrawn(location: ControlLocation, render: ImageResult): void;
    /**
     * Update a key/value pair from the user config
     * @param key - the key that changed
     * @param value - the new value
     */
    updateUserConfig(key: string, value: boolean | number | string): void;
}
