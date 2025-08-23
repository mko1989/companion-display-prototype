/**
 * A simple class to help combine multiple styles into one that can be drawn
 */
export class FeedbackStyleBuilder {
    #combinedStyle;
    get style() {
        return this.#combinedStyle;
    }
    constructor(baseStyle) {
        this.#combinedStyle = {
            ...baseStyle,
            imageBuffers: [],
        };
    }
    /**
     * Apply a simple layer of style
     */
    applySimpleStyle(style) {
        this.#combinedStyle = {
            ...this.#combinedStyle,
            ...style,
        };
    }
    // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
    applyComplexStyle(rawValue) {
        if (typeof rawValue === 'object' && rawValue !== undefined) {
            // Prune off some special properties
            const prunedValue = { ...rawValue };
            delete prunedValue.imageBuffer;
            delete prunedValue.imageBufferPosition;
            // Ensure `textExpression` is set at the same times as `text`
            delete prunedValue.textExpression;
            if ('text' in prunedValue) {
                prunedValue.textExpression = rawValue.textExpression || false;
            }
            this.#combinedStyle = {
                ...this.#combinedStyle,
                ...prunedValue,
            };
            // Push the imageBuffer into an array
            if (rawValue.imageBuffer) {
                this.#combinedStyle.imageBuffers.push({
                    ...rawValue.imageBufferPosition,
                    ...rawValue.imageBufferEncoding,
                    buffer: rawValue.imageBuffer,
                });
            }
        }
    }
}
//# sourceMappingURL=FeedbackStyleBuilder.js.map