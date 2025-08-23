import { Database as SQLiteDB } from 'better-sqlite3';
/**
 * Create a new SQLite database, handling the native binding once packaged
 * @param filename Filename of the database, or :memory: for in-memory
 * @returns
 */
export declare function createSqliteDatabase(filename: string): SQLiteDB;
