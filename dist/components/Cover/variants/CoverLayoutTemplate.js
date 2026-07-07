import React, { useState, lazy, Suspense } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import FavoriteButton from '../../FavoriteButton';
import { WrapLink } from '../../Link';
import styles from '../Cover.module.css';
const CoverLayoutTemplate = ({ asset, id, link, title, favoritesKey, hasTripBuilder, heading = 2, sticker, className = '', style, children, ref, ...otherProps }) => {
    var _a, _b, _c, _d;
    const classes = getClasses({
        classes: [
            'cover-template',
            (asset === null || asset === void 0 ? void 0 : asset.type) === 'video' ? 'has-video' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const [lightBoxOpen, setLightBoxOpen] = useState(false);
    const LightboxButton = lazy(() => import('../../LightboxButton'));
    const LightboxMedia = lazy(() => import('../../LightboxMedia'));
    const PlayButton = lazy(() => import('../../PlayButton'));
    const background = (asset === null || asset === void 0 ? void 0 : asset.type) === 'video' && ((_b = (_a = asset === null || asset === void 0 ? void 0 : asset.coverImage) === null || _a === void 0 ? void 0 : _a.defaultSource) === null || _b === void 0 ? void 0 : _b.url)
        ? asset.coverImage.defaultSource.url
        : (_c = asset === null || asset === void 0 ? void 0 : asset.defaultSource) === null || _c === void 0 ? void 0 : _c.url;
    return (React.createElement("article", { className: classes, ref: ref, "aria-labelledby": `${id}_title`, style: {
            '--cover-title-wrap': `${className === 'wrap-title'
                ? 'break-word'
                : 'normal'}`,
            ...(background
                ? {
                    '--cover-image-background': `url(${background})`,
                }
                : {}),
            ...style,
        }, ...otherProps },
        React.createElement("div", { className: styles.details },
            sticker,
            React.createElement(WrapLink, { className: styles['cover-title-wrapper'], link: link },
                React.createElement(Text, { className: styles['cover-title'], id: `${id}_title`, as: `h${heading}`, variant: 'textMd', weight: 'semibold' }, title)),
            children),
        React.createElement("div", { role: 'img', "aria-label": title, className: styles.image }),
        hasTripBuilder && id && favoritesKey && (React.createElement(FavoriteButton, { favoritesData: { type: favoritesKey, id } })),
        (asset === null || asset === void 0 ? void 0 : asset.type) === 'video' && ((_d = asset === null || asset === void 0 ? void 0 : asset.defaultSource) === null || _d === void 0 ? void 0 : _d.url) && (React.createElement(Suspense, { fallback: React.createElement("div", null) },
            React.createElement(LightboxButton, { isOpen: lightBoxOpen, setIsOpen: setLightBoxOpen, "aria-label": 'Play Video', "aria-atomic": true, "aria-relevant": 'all', "aria-live": 'polite', className: styles['play-button'] },
                React.createElement(PlayButton, { size: 'large', isButton: false })),
            React.createElement(LightboxMedia, { media: {
                    kind: 'video',
                    source: asset.defaultSource.url,
                    caption: asset.altText,
                    isOpen: lightBoxOpen,
                }, isOpen: lightBoxOpen, setIsOpen: setLightBoxOpen, "aria-hidden": !lightBoxOpen })))));
};
export default CoverLayoutTemplate;
