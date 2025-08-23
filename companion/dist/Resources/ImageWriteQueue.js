/*
 * This file is part of the Companion project
 * Copyright (c) 2018 Bitfocus AS
 * Authors: William Viker <william@bitfocus.io>, Håkon Nessjøen <haakon@bitfocus.io>
 *
 * This program is free software.
 * You should have received a copy of the MIT licence as well as the Bitfocus
 * Individual Contributor License Agreement for companion along with
 * this program.
 */
export class ImageWriteQueue {
    /**
     * Images currently being processed
     */
    #inProgress = new Set();
    /**
     * Maximum number of images to process concurrently
     */
    #maxConcurrent = 3;
    /**
     * Images pending being processed
     */
    #pendingImages = [];
    #logger;
    #callback;
    constructor(logger, callback, maxConcurrent) {
        this.#logger = logger;
        this.#callback = callback;
        if (maxConcurrent !== undefined)
            this.#maxConcurrent = maxConcurrent;
    }
    /**
     * Queue an operation for the queue
     * @param key
     * @param args Arguments for the callback
     */
    queue(key, ...args) {
        let updated = false;
        // Try and replace an existing queued image first
        for (const img of this.#pendingImages) {
            if (img.key === key) {
                img.args = args;
                updated = true;
                break;
            }
        }
        // If key isnt queued, then append
        if (!updated) {
            this.#pendingImages.push({ key: key, args: args });
        }
        this.#tryDequeue();
    }
    /**
     * Try executing the next image in the queue
     */
    #tryDequeue() {
        // Start another if not too many in progress
        if (this.#inProgress.size <= this.#maxConcurrent && this.#pendingImages.length > 0) {
            // Find first image where key is not being worked on
            const nextImageIndex = this.#pendingImages.findIndex((img) => !this.#inProgress.has(img.key));
            if (nextImageIndex === -1) {
                return;
            }
            const nextImage = this.#pendingImages[nextImageIndex];
            this.#pendingImages.splice(nextImageIndex, 1);
            if (!nextImage) {
                return;
            }
            // Track which key is being processed
            this.#inProgress.add(nextImage.key);
            void this.#callback(nextImage.key, ...nextImage.args)
                .catch((e) => {
                // Ensure it doesnt error out
                this.#logger.silly('fillImage error:', e);
            })
                .then(() => {
                // Stop tracking key
                this.#inProgress.delete(nextImage.key);
                // Run again
                setImmediate(() => {
                    this.#tryDequeue();
                });
            });
        }
    }
}
//# sourceMappingURL=ImageWriteQueue.js.map