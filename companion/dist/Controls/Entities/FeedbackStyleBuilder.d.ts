import type { ButtonStyleProperties, UnparsedButtonStyle } from '@companion-app/shared/Model/StyleModel.js';
/**
 * A simple class to help combine multiple styles into one that can be drawn
 */
export declare class FeedbackStyleBuilder {
    #private;
    get style(): UnparsedButtonStyle;
    constructor(baseStyle: ButtonStyleProperties);
    /**
     * Apply a simple layer of style
     */
    applySimpleStyle(style: Partial<ButtonStyleProperties> | undefined): void;
    applyComplexStyle(rawValue: any): void;
}
