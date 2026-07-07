export default function getOrValidateLocale(localeArg) {
    var _a, _b, _c;
    let locale = 'en-US';
    if (localeArg) {
        locale = localeArg;
    }
    else if (typeof window !== 'undefined') {
        locale = ((_a = window.navigator) === null || _a === void 0 ? void 0 : _a.language) || 'en-US';
    }
    try {
        new Date().toLocaleString(locale);
    }
    catch (_e) {
        if (typeof process !== 'undefined' &&
            ((_b = process.env) === null || _b === void 0 ? void 0 : _b.NODE_ENV) !== 'production') {
            // eslint-disable-next-line no-console
            console.warn(`Calendar: Invalid locale: ${locale}`);
        }
        if (typeof window !== 'undefined') {
            locale = ((_c = window.navigator) === null || _c === void 0 ? void 0 : _c.language) || 'en-US';
        }
    }
    return locale;
}
