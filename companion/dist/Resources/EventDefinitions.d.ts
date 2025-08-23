import type { EventDefinition } from '@companion-app/shared/Model/Common.js';
import type { EventInstance } from '@companion-app/shared/Model/EventModel.js';
import type { InternalVisitor } from '../Internal/Types.js';
/**
 * Definitions for the trigger event types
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
export declare const EventDefinitions: Record<string, EventDefinition>;
/**
 * Visit any references within an event
 * @param visitor Visitor to be used
 * @param event Events to fixup
 */
export declare function visitEventOptions(visitor: InternalVisitor, event: EventInstance): void;
