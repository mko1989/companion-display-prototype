export interface NavButtonDefinition {
    type: 'pageup' | 'pagedown' | 'pagenum';
    location: {
        column: number;
        row: number;
    };
}
/**
 * Default buttons on fresh pages
 */
export declare const default_nav_buttons_definitions: NavButtonDefinition[];
