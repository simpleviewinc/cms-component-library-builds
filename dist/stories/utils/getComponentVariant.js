function getComponentVariant({ type, listingsCategoryMap, primaryCategory, }) {
    if (type !== 'listing') {
        return type;
    }
    if (primaryCategory) {
        const listingCategoryKeys = Object.entries(listingsCategoryMap);
        // What a terrible rule...
        // eslint-disable-next-line no-restricted-syntax
        for (const [key, categoryIds] of listingCategoryKeys) {
            if (categoryIds.includes(Number(primaryCategory))) {
                return key;
            }
        }
    }
    return 'slide';
}
export default getComponentVariant;
