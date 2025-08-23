/**
 * Class providing 'shared' udp sockets for modules.
 *
 * @author Julian Waller <me@julusian.co.uk>
 * @since 3.3.0
 * @copyright 2024 Bitfocus AS
 * @license
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for Companion along with
 * this program.
 */
export declare class InstanceSharedUdpManager {
    #private;
    /**
     * Count the number of active ports
     */
    countActivePorts(): number;
    /**
     * Add a listener
     */
    joinPort(family: 'udp4' | 'udp6', portNumber: number, ownerId: string, messageHandler: InstanceSharedUdpMember['messageHandler'], errorHandler: InstanceSharedUdpMember['errorHandler']): Promise<string>;
    /**
     * Remove a listener
     */
    leavePort(ownerId: string, handleId: string): void;
    /**
     * Remove all listeners belonging to an owner
     */
    leaveAllFromOwner(ownerId: string): void;
    /**
     * Send a message from a shared port
     */
    sendOnPort(ownerId: string, handleId: string, address: string, port: number, message: Uint8Array): void;
}
interface InstanceSharedUdpMember {
    ownerId: string;
    handleId: string;
    messageHandler: (message: Buffer, rInfo: import('dgram').RemoteInfo) => void;
    errorHandler: (error: Error) => void;
}
export {};
