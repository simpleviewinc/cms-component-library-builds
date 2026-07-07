type IndexArrayReturnType = {
    [index: string]: {
        [index: string]: any;
    };
};
/**
 * `indexArray` returns an object from an `array` whose primary keys are the values of the specified `key`.
 * If `multiple` is set to `true`, the returned object's values will each be an array of objects, grouped by the values of `key`.
 */
export declare function indexArray(array: {
    [index: string]: any;
}[], key: string | string[] | ((arg: object) => string), multiple?: boolean): IndexArrayReturnType;
export {};
