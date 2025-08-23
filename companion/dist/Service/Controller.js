import { ServiceArtnet } from './Artnet.js';
import { ServiceBonjourDiscovery } from './BonjourDiscovery.js';
import { ServiceElgatoPlugin } from './ElgatoPlugin.js';
import { ServiceEmberPlus } from './EmberPlus.js';
import { ServiceHttpApi } from './HttpApi.js';
import { ServiceHttps } from './Https.js';
import { ServiceOscListener } from './OscListener.js';
import { ServiceRosstalk } from './Rosstalk.js';
import { ServiceSatelliteTcp } from './SatelliteTcp.js';
import { ServiceSurfaceDiscovery } from './SurfaceDiscovery.js';
import { ServiceTcp } from './Tcp.js';
import { ServiceUdp } from './Udp.js';
import { ServiceVideohubPanel } from './VideohubPanel.js';
import { ServiceSatelliteWebsocket } from './SatelliteWebsocket.js';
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
export class ServiceController {
    httpApi;
    https;
    oscSender;
    oscListener;
    tcp;
    udp;
    emberplus;
    artnet;
    rosstalk;
    satelliteTcp;
    satelliteWebsocket;
    elgatoPlugin;
    videohubPanel;
    bonjourDiscovery;
    surfaceDiscovery;
    constructor(serviceApi, userconfig, oscSender, controlEvents, surfaceController, pageStore, instanceController, io, express) {
        this.httpApi = new ServiceHttpApi(serviceApi, userconfig, express);
        this.https = new ServiceHttps(userconfig, express, io);
        this.oscSender = oscSender;
        this.oscListener = new ServiceOscListener(serviceApi, userconfig);
        this.tcp = new ServiceTcp(serviceApi, userconfig);
        this.udp = new ServiceUdp(serviceApi, userconfig);
        this.emberplus = new ServiceEmberPlus(serviceApi, userconfig, pageStore);
        this.artnet = new ServiceArtnet(serviceApi, userconfig);
        this.rosstalk = new ServiceRosstalk(serviceApi, userconfig);
        this.satelliteTcp = new ServiceSatelliteTcp(serviceApi.appInfo, surfaceController, userconfig);
        this.satelliteWebsocket = new ServiceSatelliteWebsocket(serviceApi.appInfo, surfaceController, userconfig);
        this.elgatoPlugin = new ServiceElgatoPlugin(serviceApi, surfaceController, userconfig);
        this.videohubPanel = new ServiceVideohubPanel(surfaceController, userconfig);
        this.bonjourDiscovery = new ServiceBonjourDiscovery(userconfig, instanceController);
        this.surfaceDiscovery = new ServiceSurfaceDiscovery(userconfig);
        controlEvents.on('updateButtonState', (location, pushed, surfaceId) => {
            this.emberplus.updateButtonState(location, pushed, surfaceId);
        });
    }
    onButtonDrawn(location, render) {
        this.tcp.onButtonDrawn(location, render);
        this.emberplus.onButtonDrawn(location, render);
        this.elgatoPlugin.onButtonDrawn(location, render);
    }
    /**
     * Update a key/value pair from the user config
     * @param key - the key that changed
     * @param value - the new value
     */
    updateUserConfig(key, value) {
        this.artnet.updateUserConfig(key, value);
        this.bonjourDiscovery.updateUserConfig(key, value);
        this.elgatoPlugin.updateUserConfig(key, value);
        this.emberplus.updateUserConfig(key, value);
        this.https.updateUserConfig(key, value);
        this.oscListener.updateUserConfig(key, value);
        this.oscSender.updateUserConfig(key, value);
        this.rosstalk.updateUserConfig(key, value);
        this.satelliteTcp.updateUserConfig(key, value);
        this.satelliteWebsocket.updateUserConfig(key, value);
        this.tcp.updateUserConfig(key, value);
        this.udp.updateUserConfig(key, value);
        this.videohubPanel.updateUserConfig(key, value);
        this.surfaceDiscovery.updateUserConfig(key, value);
    }
}
//# sourceMappingURL=Controller.js.map