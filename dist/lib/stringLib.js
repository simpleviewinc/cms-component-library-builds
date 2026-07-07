/* eslint-disable no-useless-escape */
import * as cheerio from 'cheerio';
import he from 'he';
// create a regex to handle greedy matching for the tags outlined below, otherwise comments, tags, tags left open and then trailing < > left behind
const blockTags = [
    'head',
    'title',
    'style',
    'script',
    'noscript',
    'textarea',
    'iframe',
    'embed',
    'object',
    'canvas',
];
const blockMatch = blockTags.map((val) => {
    return `<${val}[\\s\\S]*?>[\\s\\S]*?</${val}>`;
});
// match comments any then any characters
const commentMatch = '<!--[\\s\\S]*?-->';
// match tags which might start with /, have a name and then have attributes until a close tag
const genericTagMatch = '</?([\\w-]+)[\\s\\S]*?>';
// match tags which might start with /, have a name, but then lookahead to make sure we hit a < or $ before we hit a >.
// Since it's a lookahead we still only capture/replace the inital tag
const brokenMatch = '</?[\\w-]+(?=[^>]*?(?:<|$))';
// default removes block tags, broken tags, html comments, and generic tags
const defaultMatchArray = blockMatch.concat(brokenMatch, commentMatch);
const defaultRegex = new RegExp(defaultMatchArray.concat(genericTagMatch).join('|'), 'g');
const inlineTags = ['a', 'span', 'b', 'strong', 'i'];
export function substringOnWord(text, limit, opts = {}) {
    // opts.ellipsis - appends ellipsis in the event the string is trimmed
    if (text === undefined || text.length === undefined)
        return text;
    let newLimit = Math.min(limit, text.length);
    const newString = text.substring(0, newLimit);
    // We don't need to split. You have the full string!
    if (newLimit === text.length)
        return text;
    while (newLimit !== 0 && text[newLimit] !== ' ') {
        newLimit--;
    }
    // append an ellipsis to the string
    if (opts.ellipsis && newString !== '')
        return `${newString} ...`;
    return newString;
}
export function htmlSubstring(html, limit) {
    if (html.length <= limit) {
        return html;
    }
    // we only want to count characters you can see so &amp; should really be just & and double spaces are rendered as one space
    let htmlDecoded = he.decode(html);
    htmlDecoded = htmlDecoded.replace(/\s+/g, ' ').trim();
    let incBuffer = true;
    let inTag = false;
    let newData = '';
    let bufferData = '';
    let validTotal = 0;
    let validCount = 0;
    let i = 0;
    const len = htmlDecoded.length;
    for (i = 0; i < len; i++) {
        incBuffer = true;
        if (htmlDecoded[i] === '<') {
            // opening an html tag
            inTag = true;
        }
        else if (htmlDecoded[i] === '>') {
            // closing an html tag
            inTag = false;
        }
        else if (htmlDecoded[i] === ' ' && inTag === false) {
            // hit a space, allowing us to accept buffer items into our string
            validTotal += validCount;
            validCount = 1;
            newData += bufferData;
            bufferData = htmlDecoded[i];
            incBuffer = false;
        }
        else if (inTag === false) {
            // if not in a tag increase the character count
            validCount++;
        }
        if (incBuffer === true) {
            bufferData += htmlDecoded[i];
        }
        if (validCount + validTotal > limit) {
            // we have more characters to add than the limit will accept, empty the buffer and break
            bufferData = '';
            break;
        }
    }
    // concat the remaining buffer, convert to string
    const newDataString = (newData + bufferData).trim();
    // process the string into dom elements, closing open tags
    htmlDecoded = cheerio.load(newDataString, null, false).html();
    // htmlDecoded = newDataString;
    // should return html with non-ASCII characters entity encoded
    // this allows us to return html containing &, <, >, ", ', and `, othwerise the content would be entity encoded
    if (htmlDecoded) {
        return he.encode(htmlDecoded, { allowUnsafeSymbols: true });
    }
    Error('There was an error processing the HTML');
    return null;
}
export function stripHtml(str, args = {}) {
    if (str === undefined || str === '') {
        return '';
    }
    // pre-lowercase all HTML tags which contain an upper-case letter
    let strReplaced = str.replace(/<\/?\w*[A-Z]\w*[\s\>]/g, (match) => {
        return match.toLowerCase();
    });
    // remove tags, strips out the contents of a specific set of tags declared above, otherwise just removes start and end tags
    let regex = defaultRegex;
    if (args.allowTags !== undefined) {
        // instead of the _genericTagMatch we build our own with a negative lookahead to exclude matching tags we allow, since a match would remove it
        const allowTagsMatch = `<(?!\\/?(${args.allowTags.join('|')})(>|\\s))\/?[\\w-]+[\\s\\S]*?>`;
        regex = new RegExp(defaultMatchArray.concat(allowTagsMatch).join('|'), 'g');
    }
    strReplaced = strReplaced.replace(regex, (tag, tagName) => {
        if (inlineTags.indexOf(tagName) > -1) {
            return '';
        }
        return ' ';
    });
    return strReplaced.replace(/\s+/g, ' ').trim();
}
