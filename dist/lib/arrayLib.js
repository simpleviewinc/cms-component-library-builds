/*
    ArrayLib functions have been copied and refactored from cms-core.
    Visit this page for documentation: https://simpleviewtools.atlassian.net/wiki/spaces/TECHCMS3/pages/35390252/arrayLib
*/
function getIndexValue(
// eslint-disable-next-line @typescript-eslint/no-explicit-any
variable, path) {
    let temp = variable;
    for (let i = 0; i < path.length; i++) {
        temp = temp[path[i]];
    }
    return String(temp);
}
/**
 * `indexArray` returns an object from an `array` whose primary keys are the values of the specified `key`.
 * If `multiple` is set to `true`, the returned object's values will each be an array of objects, grouped by the values of `key`.
 */
export function indexArray(
// eslint-disable-next-line @typescript-eslint/no-explicit-any
array, key, multiple = false) {
    const indexed = {};
    for (let i = 0; i < array.length; i++) {
        const item = array[i];
        const tempKey = key instanceof Function
            ? key(item)
            : getIndexValue(item, [key].flat());
        if (multiple) {
            if (indexed[tempKey] === undefined)
                indexed[tempKey] = [];
            indexed[tempKey].push(item);
        }
        else
            indexed[tempKey] = item;
    }
    return indexed;
}
