import { Database as SQLiteDB } from 'better-sqlite3';
import { Logger } from '../../Log/Controller.js';
export declare function createTables(store: SQLiteDB | undefined, defaultTable: string, logger: Logger): void;
