import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Banner from '../Banner';
import CollectionHeader from '../CollectionHeader/CollectionHeader';
import styles from './AlternatingBanner.module.css';
/**
 * The `AlternatingBanner` component displays a column of banners with the image and text alternating positions.
 *
 * The following are some classes and CSS variables can be utilized for easy conditional rendering / to override default styles:
 * - `--alt-banner-padding-inline-override` overrides the inline padding of the entire alternating banner when not set to `fullwidth`.
 * - `--alt-banner-max-width-override` overrides the max-width of the entire alternating banner when not set to `fullwidth`.
 * - `--alt-banner-gap-override` overrides the gap of the entire alternating banner.
 * - `--alt-banner-heading-gap-override` overrides the gap of the heading title and link portion of the alternating banner.
 * - `--alt-banner-content-gap-override` overrides the gap of the content portion of the alternating banner.
 */
const AlternatingBanner = ({ data, title, headerButtonText = 'View All', headerLink, headerLinkEndIcon, headerHeading = 3, fullwidth, className = '', ref, ...args }) => {
    const classes = getClasses({
        classes: [
            'alternating-banner',
            fullwidth ? 'full-width' : 'contained-width',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'Alternating Banner' },
        React.createElement("div", { ref: ref, className: classes, ...args },
            React.createElement(CollectionHeader, { className: styles['alternating-banner-heading'], title: title, heading: headerHeading, link: headerLink, linkEndIcon: headerLinkEndIcon, buttonName: headerButtonText }),
            !!data && (React.createElement("div", { className: styles.content }, data.map((item) => (React.createElement(Banner, { key: item.title, ...item, fullwidth: true }))))))));
};
export default AlternatingBanner;
