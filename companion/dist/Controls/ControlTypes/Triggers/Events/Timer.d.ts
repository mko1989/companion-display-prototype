import type { TriggerEvents } from '../../../../Controls/TriggerEvents.js';
import type { EventInstance } from '@companion-app/shared/Model/EventModel.js';
import { TriggerExecutionSource } from '../TriggerExecutionSource.js';
/**
 * This is the runner for time based trigger events
 *
 * @author Håkon Nessjøen <haakon@bitfocus.io>
 * @author Keith Rocheck <keith.rocheck@gmail.com>
 * @author William Viker <william@bitfocus.io>
 * @author Julian Waller <me@julusian.co.uk>
 * @since 3.0.0
 * @copyright 2022 Bitfocus AS
 * @license
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for Companion along with
 * this program.
 */
export declare class TriggersEventTimer {
    #private;
    constructor(eventBus: TriggerEvents, controlId: string, executeActions: (nowTime: number, source: TriggerExecutionSource) => void);
    /**
     * Destroy this event handler
     */
    destroy(): void;
    /**
     * Get a description for an interval event
     */
    getIntervalDescription(event: EventInstance): string;
    /**
     * Get a description for a time of day event
     */
    getTimeOfDayDescription(event: EventInstance): string;
    /**
     * Get a description for a time of day event
     */
    getSpecificDateDescription(event: EventInstance): string;
    /**
     * Get a description for a sun event
     */
    getSunDescription(event: EventInstance): string;
    /**
     * Set whether the events are enabled
     */
    setEnabled(enabled: boolean): void;
    /**
     * Add an interval event listener
     * @param id Id of the event
     * @param period Time interval of the trigger (in seconds)
     */
    setInterval(id: string, period: number): void;
    /**
     * Remove an interval event listener
     */
    clearInterval(id: string): void;
    /**
     * Add a timeofday event listener
     */
    setTimeOfDay(id: string, time: Record<string, any>): void;
    /**
     * Remove a timeofday event listener
     * @param id Id of the event
     */
    clearTimeOfDay(id: string): void;
    /**
     * Add a specificDate event listener
     */
    setSpecificDate(id: string, date: Record<string, any>): void;
    /**
     * Remove a specificDate event listener
     * @param id Id of the event
     */
    clearSpecificDate(id: string): void;
    /**
     * Add a sun event listener
     */
    setSun(id: string, params: Record<string, any>): void;
    /**
     * Remove a timeofday event listener
     */
    clearSun(id: string): void;
}
