function getBestEventCategory({ primaryCategory, cat, cats, subcats, }) {
    if (primaryCategory) {
        return primaryCategory;
    }
    if (cat) {
        return cat;
    }
    if (cats === null || cats === void 0 ? void 0 : cats.length) {
        return cats[0];
    }
    if (subcats === null || subcats === void 0 ? void 0 : subcats.length) {
        return subcats[0];
    }
    return undefined;
}
export default getBestEventCategory;
