import type winston from 'winston';
export declare class ImageWriteQueue<TKey extends string | number, TArgs extends any[]> {
    #private;
    constructor(logger: winston.Logger, callback: (key: TKey, ...args: NoInfer<TArgs>) => Promise<void>, maxConcurrent?: number);
    /**
     * Queue an operation for the queue
     * @param key
     * @param args Arguments for the callback
     */
    queue(key: TKey, ...args: TArgs): void;
}
