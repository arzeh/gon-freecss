/**
 * @param {GonObject} resource
 * @param {(key: string) => string} [findText]
 */
export function normalize(resource: GonObject, findText?: (key: string) => string): any;
/**
 * @param {string} input
 * @param {(key: string) => string} [findText]
 * @returns {Record<string, unknown>}
 */
export function parse(input: string, findText?: (key: string) => string): Record<string, unknown>;
export type GonObject = {
    children_array: GonObject[];
    name?: string | undefined;
    type?: "string" | "object" | "array" | undefined;
    value?: unknown;
};
