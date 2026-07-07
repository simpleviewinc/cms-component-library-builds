import createImageFromLeoMedia from './createImageFromLeoMedia';
const generateSourcesParams = {
    sizes: [],
    defaultSize: {
        width: 75,
        aspect: 1,
    },
};
export function createPoiFromListing({ listing, icon, subtitle, }) {
    var _a, _b;
    return {
        id: listing.recid || '',
        latitude: listing.latitude || 0,
        longitude: listing.longitude || 0,
        title: listing.title,
        icon,
        slideProps: {
            asset: ((_a = listing.media) === null || _a === void 0 ? void 0 : _a[0]) &&
                createImageFromLeoMedia((_b = listing.media) === null || _b === void 0 ? void 0 : _b[0], generateSourcesParams),
            subtitle: subtitle && subtitle(listing),
        },
    };
}
