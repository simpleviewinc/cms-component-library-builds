import React, { Children, useEffect, useState, } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import { slugify } from '../../lib/urlLib';
import { Text } from '../Text';
import styles from './Jumplist.module.css';
/**
 * Jumplist displays a list of Jumplist Items and adds quick navigation links to the top.
 */
const Jumplist = ({ title, heading = 2, navColumns = 1, items, fullwidth, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'jumplist',
            fullwidth ? 'full-width' : 'contained-width',
            `${navColumns === 1 ? 'one' : 'two'}-column`,
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const [els, setEls] = useState([]);
    useEffect(() => {
        const newEls = [];
        Children.forEach(items, (item) => {
            var _a;
            if (!React.isValidElement(item))
                return;
            if (typeof process !== 'undefined' &&
                ((_a = process === null || process === void 0 ? void 0 : process.env) === null || _a === void 0 ? void 0 : _a.NODE_ENV) !== 'production') {
                if (!item.props.title) {
                    // eslint-disable-next-line no-console
                    console.warn(`Jumplist: omitted item due to missing title prop`);
                }
                if (!item.key) {
                    // eslint-disable-next-line no-console
                    console.warn(`Jumplist: omitted item due to missing key prop`);
                }
            }
            if (item.props.title && item.key) {
                newEls.push({
                    title: item.props.title,
                    slug: slugify(item.props.title),
                    heading: item.props.heading || 3,
                    key: item.key,
                });
            }
        });
        setEls(newEls);
    }, [items]);
    return (React.createElement(ErrorBoundary, { name: 'Jumplist' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps },
            !!title && (React.createElement(Text, { as: `h${heading}`, variant: 'displayXs', weight: 'semibold', className: `jumplist-heading ${styles['jumplist-heading']}` }, title)),
            React.createElement("nav", { className: `jumplist-links ${styles['jumplist-links']}` },
                React.createElement("ul", null, els.map((item) => (React.createElement("li", { key: `link-${item.key}` },
                    React.createElement("a", { href: `#${item.slug}` }, item.title)))))),
            React.createElement("div", { className: `jumplist-list ${styles['jumplist-list']}` }, items))));
};
export default Jumplist;
