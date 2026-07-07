import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import { WrapLink } from '../../Link';
import ListingMedia from '../../ListingMedia';
import { Text } from '../../Text';
import ErrorBoundary from '../../ErrorBoundary';
import styles from '../LEOSlide.module.css';
/**
 * The `LEOSlideLayout` component handles the layout of the LEO Slides.
 */
const LEOSlideLayout = ({ id, title, link, assets, contentLeft, contentRight, stickerContent, favoritesKey, hasTripBuilder, heading = 2, className = '', children, ...otherProps }) => {
    const classes = getClasses({
        classes: ['leo-slide', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'LEO Slide' },
        React.createElement("div", { className: classes, ...otherProps },
            React.createElement("div", { className: styles['flex-wrapper'] },
                React.createElement("div", { className: styles['content-wrapper'] },
                    stickerContent && (React.createElement("span", { className: styles.sticker }, stickerContent)),
                    React.createElement(WrapLink, { className: styles['slide-wraplink'], link: link },
                        React.createElement(Text, { as: `h${heading}`, className: styles.title }, title)),
                    React.createElement("div", { className: styles.content }, children)),
                contentRight && (React.createElement("div", { className: styles['content-right'] }, contentRight))),
            React.createElement("div", { className: styles['image-wrapper'] },
                contentLeft && (React.createElement("span", { className: styles['left-content'] }, contentLeft)),
                assets.length > 0 && (React.createElement(ListingMedia, { className: styles.media, assets: assets, favBtnPadding: 16, favoritesData: id && favoritesKey
                        ? {
                            type: favoritesKey,
                            id,
                        }
                        : undefined, link: link, hasTripBuilder: hasTripBuilder }))))));
};
export default LEOSlideLayout;
