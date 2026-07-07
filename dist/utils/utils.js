import { stripHtml } from '../lib/stringLib';
export function injectDangerousHtml(children) {
    if (typeof children === 'string') {
        return { children };
    }
    return { dangerouslySetInnerHTML: children };
}
export function dangerousHtmlToText(str) {
    if (typeof str === 'string') {
        return str;
    }
    const { __html: html } = str || {};
    if (typeof html !== 'string') {
        return '';
    }
    return stripHtml(html);
}
export function getAssetUrl({ asset, isVideo, }) {
    var _a, _b, _c, _d;
    return isVideo
        ? asset.videourl ||
            asset.thumbnail ||
            ((_a = asset.resource_raw) === null || _a === void 0 ? void 0 : _a.secure_url) ||
            ((_b = asset.resource_raw) === null || _b === void 0 ? void 0 : _b.url)
        : (asset === null || asset === void 0 ? void 0 : asset.thumbnail) ||
            ((_c = asset === null || asset === void 0 ? void 0 : asset.resource_raw) === null || _c === void 0 ? void 0 : _c.secure_url) ||
            ((_d = asset === null || asset === void 0 ? void 0 : asset.resource_raw) === null || _d === void 0 ? void 0 : _d.url);
}
export function componentArgFactory(_) {
    return (args, getVariant) => {
        return {
            createArgs: (data) => {
                const type = getVariant(data);
                const resolvedArgs = args(data);
                return {
                    ...(type in resolvedArgs
                        ? resolvedArgs[type]
                        : resolvedArgs.default),
                    type,
                };
            },
        };
    };
}
