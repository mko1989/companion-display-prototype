export class ImageResult {
    /**
     * Image data-url for webui clients
     */
    #dataUrl;
    /**
     * Image pixel buffer
     */
    buffer;
    /**
     * Image pixel buffer width
     */
    bufferWidth;
    /**
     * Image pixel buffer height
     */
    bufferHeight;
    /**
     * Image draw style
     */
    style;
    /**
     * Last updated time
     */
    updated;
    constructor(buffer, width, height, dataUrl, style) {
        this.buffer = buffer;
        this.bufferWidth = width;
        this.bufferHeight = height;
        this.#dataUrl = dataUrl;
        this.style = style;
        this.updated = Date.now();
    }
    /**
     * Get the image as a data url which can be used by a web base client
     */
    get asDataUrl() {
        return this.#dataUrl;
    }
    get bgcolor() {
        if (typeof this.style === 'object') {
            return this.style.bgcolor ?? 0;
        }
        else {
            return 0;
        }
    }
}
//# sourceMappingURL=ImageResult.js.map