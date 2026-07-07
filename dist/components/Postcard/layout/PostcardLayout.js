import React from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import { WrapLink } from '../../Link';
import SlideMedia from '../../SlideMedia';
import PhotoCredit from '../../PhotoCredit';
import styles from './PostcardLayout.module.css';
/**
 * The `PostcardLayout` component handles the layout of the Postcards.
 */
const PostcardLayout = ({ id, title, link, credit, asset, favoritesKey, hasTripBuilder, sponsored, heading = 3, hidePhotoCredit = false, hidePhotoCreditIcon = false, contentLeft, stickerOverlay: pictureContent, subtitle, className = '', children, ref, ...args }) => {
    const classes = getClasses({
        classes: ['postcard-layout', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'PostcardLayout' },
        React.createElement("div", { ref: ref, className: classes, ...args },
            sponsored && (React.createElement(Text, { as: 'span', variant: 'textMd', className: styles.sponsored }, "Sponsored")),
            React.createElement("div", { className: styles['postcard-inner'] },
                React.createElement("div", { className: styles['content-wrapper'] },
                    subtitle && React.createElement("div", null, subtitle),
                    title && (React.createElement(WrapLink, { link: link || undefined, className: styles['slide-wraplink'] },
                        React.createElement(Text, { className: styles.title, as: `h${heading}`, variant: 'textMd', weight: 'semibold' }, title))),
                    React.createElement("div", { className: styles.content }, children),
                    !hidePhotoCredit && credit && (React.createElement(PhotoCredit, { variant: 'uncontained', hideIcon: hidePhotoCreditIcon, title: credit }))),
                React.createElement("div", { className: styles['image-wrapper'] },
                    !!pictureContent && (React.createElement("div", { className: styles['picture-content'] }, pictureContent)),
                    !hidePhotoCredit && credit && (React.createElement(PhotoCredit, { variant: 'contained', hideIcon: hidePhotoCreditIcon, title: credit })),
                    asset && (React.createElement(SlideMedia, { className: styles.media, asset: asset, aspectRatio: [100, 125], favBtnPadding: 12, favoritesData: id && favoritesKey
                            ? {
                                type: favoritesKey,
                                id,
                            }
                            : undefined, "aria-label": title, hasTripBuilder: hasTripBuilder }))),
                !!contentLeft && (React.createElement(WrapLink, { className: styles['content-left'], link: link || undefined }, contentLeft))))));
};
export default PostcardLayout;
