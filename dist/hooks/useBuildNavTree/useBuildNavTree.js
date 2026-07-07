import { indexArray } from '../../lib/arrayLib';
function calculateDepths(depth, navItem) {
    var _a;
    const returnItem = navItem;
    returnItem.depth = depth;
    (_a = returnItem.shownChildren) === null || _a === void 0 ? void 0 : _a.forEach((child) => calculateDepths(depth + 1, child));
    return returnItem;
}
function buildNavTree({ docs, args, callback = () => { }, }) {
    var _a, _b, _c;
    const topDoc = (_a = docs.find((doc) => doc.folderHref === args.start)) !== null && _a !== void 0 ? _a : docs[0];
    const section = {
        shownChildren: [],
        data: {
            id: topDoc.id,
            title: topDoc.title,
            href: topDoc.href,
        },
        href: topDoc.href,
    };
    const casted = docs.map((doc) => {
        return {
            data: doc,
            shownChildren: [],
            isLazyLoaded: true,
            href: doc.href,
            target: doc.new_window ? '_blank' : '_self',
        };
    });
    const idIndex = indexArray(casted, ['data', 'id']);
    for (let i = 0; i < casted.length; i++) {
        const doc = casted[i];
        doc.section = args.section;
        if (!!doc.data.parent_id && !!idIndex[doc.data.parent_id]) {
            idIndex[doc.data.parent_id].shownChildren.push(doc);
        }
        else if (!doc.data.parent_id) {
            (_b = section.shownChildren) === null || _b === void 0 ? void 0 : _b.push(doc);
        }
    }
    const rootItem = calculateDepths(1, casted.find((doc) => doc.data.folderHref === args.start));
    const returnValue = args.start === '/' ? section : rootItem;
    returnValue.shownChildren = (_c = returnValue === null || returnValue === void 0 ? void 0 : returnValue.shownChildren) === null || _c === void 0 ? void 0 : _c.sort((a, b) => {
        if (a.data.sortorder && b.data.sortorder)
            return a.data.sortorder - b.data.sortorder;
        return 0;
    });
    callback(returnValue);
    return returnValue;
}
/**
 * The `useBuildNavTree` hook returns a function which creates a fully formatted nav tree object for use in building site navigations
 */
export default function useBuildNavTree() {
    return buildNavTree;
}
