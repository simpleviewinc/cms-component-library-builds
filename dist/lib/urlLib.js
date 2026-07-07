// Source: https://github.com/simpleviewinc/cms-core/blob/4a771929ff787bf68c3494a47aeee6fabe267f78/libs/sv/urlLib/public/index.js#L98-L117
export function slugify(s) {
    // trims
    // replaces space, period, comma, tilde, backtick, slashes with "-"
    // replaces apostrophe, double quote with nothing
    // replaces cases of "-----" with "-"
    // trims
    // encodes as URI
    // lowercases
    const replaceUnwanted = s
        .trim()
        .replace(/\x27/g, '%27')
        .replace(/[\s.,~`\\/]+/g, '-')
        .replace(/['"]/g, '')
        .replace(/[-]+/g, '-')
        .replace(/^[-]/g, '')
        .replace(/[-]$/g, '')
        .trim();
    // at a minimum, we should return "-"
    return encodeURIComponent(replaceUnwanted || '-').toLowerCase();
}
export default {};
