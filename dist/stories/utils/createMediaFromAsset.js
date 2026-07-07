const defaultAsset = {
    _id: '',
    resource_raw: { secure_url: '', url: '' },
};
export function getImageUrl(asset = defaultAsset) {
    var _a, _b;
    return (asset.thumbnail ||
        ((_a = asset.resource_raw) === null || _a === void 0 ? void 0 : _a.secure_url) ||
        ((_b = asset.resource_raw) === null || _b === void 0 ? void 0 : _b.url));
}
export function createMediaFromAsset(asset = defaultAsset) {
    const { _id: id, videourl } = asset;
    const altText = asset.altText || asset.alt_text;
    if (videourl) {
        return {
            type: 'video',
            id,
            altText,
            defaultSource: {
                url: videourl,
            },
            coverImage: {
                id: `${id}-cover`,
                defaultSource: {
                    url: getImageUrl(asset),
                },
            },
        };
    }
    const url = getImageUrl(asset);
    return {
        type: 'image',
        id,
        altText,
        defaultSource: {
            url,
        },
        sources: [
            {
                url,
            },
        ],
    };
}
