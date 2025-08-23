/**
 * Copyright 2013 Mathias Buus
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
 */
import { EventEmitter } from 'events';
import { ChildProcessByStdio, Serializable, StdioOptions } from 'child_process';
import type { Writable, Readable } from 'stream';
export interface RespawnOptions {
    cwd?: string;
    env?: NodeJS.ProcessEnv;
    uid?: number;
    gid?: number;
    stdio?: StdioOptions;
    stdout?: NodeJS.WritableStream;
    stderr?: NodeJS.WritableStream;
    silent?: boolean;
    fork?: boolean;
    windowsVerbatimArguments?: boolean;
    sleep?: number | number[] | ((restarts: number) => number);
    maxRestarts?: number;
    kill?: number | false;
}
export interface RespawnEvents {
    'force-kill': [];
    spawn: [child: RespawnChild];
    crash: [];
    stop: [];
    start: [];
    sleep: [];
    exit: [code: number | null, signal: string | null];
    stdout: [data: Buffer];
    stderr: [data: Buffer];
    message: [data: Serializable];
    warn: [err: Error];
}
export type RespawnStatus = 'stopped' | 'crashed' | 'running' | 'sleeping' | 'stopping';
export type RespawnChild = ChildProcessByStdio<null | Writable, null | Readable, null | Readable>;
export declare class RespawnMonitor extends EventEmitter<RespawnEvents> {
    #private;
    id: string | null;
    private status;
    private command;
    private cwd;
    private env;
    private uid;
    private gid;
    pid: number | undefined;
    private crashes;
    private stdio;
    private stdout;
    private stderr;
    private silent;
    private windowsVerbatimArguments;
    private spawnFn;
    crashed: boolean;
    private sleep;
    private maxRestarts;
    private kill;
    private shouldRestart;
    child: RespawnChild | null;
    private started;
    private timeout;
    constructor(command: string[] | (() => string[]), opts: RespawnOptions);
    stop(cb?: () => void): void;
    start(): void;
}
//# sourceMappingURL=Respawn.d.ts.map