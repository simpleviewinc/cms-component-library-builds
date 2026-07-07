import React, { useState, useId } from 'react';
import { getClasses } from '../../lib/componentLib';
import Image from '../Image';
import PlayButton from '../PlayButton';
import FavoriteButton from '../FavoriteButton';
import LightboxMedia from '../LightboxMedia';
import LightboxButton from '../LightboxButton';
import { WrapLink } from '../Link';
import ErrorBoundary from '../ErrorBoundary';
import styles from './SlideMedia.module.css';
/**
 * The `SlideMedia` component renders an image with a controlled aspect ratio, as well as a video play button and tripbuilder button, if needed. This is primarily used for variants of the `Card` component.
 */
const SlideMedia = ({ asset, aspectRatio = [3, 2], hasTripBuilder = false, link = undefined, playButtonSize = 'large', favBtnPadding = 16, favoritesData, className = '', ref, ...otherProps }) => {
    var _a;
    const id = useId();
    const actualID = `slide-media-${id}`;
    const classes = getClasses({
        classes: ['img-cont', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const [lightBoxOpen, setLightBoxOpen] = useState(false);
    const sourcesWithDimensions = (() => {
        var _a;
        const filteredSources = (_a = asset.sources) === null || _a === void 0 ? void 0 : _a.filter((src) => src.minScreenWidth !== undefined &&
            src.width !== undefined &&
            src.height !== undefined);
        const returnArray = [];
        if (!(filteredSources === null || filteredSources === void 0 ? void 0 : filteredSources.length))
            return returnArray;
        filteredSources.forEach((fs) => {
            if (!returnArray.some((ra) => ra.minScreenWidth === fs.minScreenWidth))
                returnArray.push(fs);
        });
        return returnArray;
    })().sort((a, b) => {
        const screenWidthA = a.minScreenWidth
            ? parseInt(a.minScreenWidth, 10)
            : 0;
        const screenWidthB = b.minScreenWidth
            ? parseInt(b.minScreenWidth, 10)
            : 0;
        if (screenWidthA < screenWidthB)
            return -1;
        if (screenWidthA > screenWidthB)
            return 1;
        return 0;
    });
    const aspectRatioStyles = (() => {
        const selector = `:where(.${styles['img-cont']}#${actualID.replaceAll(':', '\\:')})`;
        let string = `${selector} { --aspect-ratio: ${aspectRatio[0]} / ${aspectRatio[1]} }`;
        if (sourcesWithDimensions.length) {
            string += sourcesWithDimensions
                .map((src) => `@media (min-width: ${src.minScreenWidth}) { ${selector} { --aspect-ratio: ${src.width} / ${src.height}; } }`)
                .join('');
        }
        return string;
    })();
    const ariaLabel = otherProps === null || otherProps === void 0 ? void 0 : otherProps['aria-label'];
    const sanitizedArgs = { ...otherProps };
    delete sanitizedArgs['aria-label'];
    const imageProps = asset.type === 'image' ? asset : asset.coverImage;
    if (typeof process !== 'undefined' &&
        ((_a = process.env) === null || _a === void 0 ? void 0 : _a.NODE_ENV) !== 'production') {
        if (!!link && !ariaLabel) {
            // eslint-disable-next-line no-console
            console.warn('If a link is provided to `SlideMedia`, an `aria-label` should be provided to describe the link.');
        }
    }
    return (React.createElement(ErrorBoundary, { name: 'Slide Media' },
        React.createElement("style", null, aspectRatioStyles),
        React.createElement("div", { className: classes, style: {
                '--image-padding': `${favBtnPadding}px`,
                ...otherProps.style,
            }, ref: ref, id: actualID, ...sanitizedArgs },
            imageProps && (React.createElement(WrapLink, { className: styles['image-wrapper'], link: link, "aria-label": link
                    ? ariaLabel || imageProps.altText
                    : undefined },
                React.createElement(Image, { className: styles['slide-image'], ...imageProps }))),
            asset.type === 'video' && asset.defaultSource.url && (React.createElement(React.Fragment, null,
                React.createElement(LightboxButton, { isOpen: lightBoxOpen, setIsOpen: setLightBoxOpen, "aria-label": 'Play Video', className: styles['play-button'] },
                    React.createElement(PlayButton, { size: playButtonSize, isButton: false })),
                React.createElement(LightboxMedia, { media: {
                        kind: 'video',
                        source: asset.defaultSource.url,
                        caption: asset.altText,
                        isOpen: lightBoxOpen,
                    }, isOpen: lightBoxOpen, setIsOpen: setLightBoxOpen, "aria-hidden": !lightBoxOpen }))),
            !!hasTripBuilder && favoritesData && (React.createElement(FavoriteButton, { className: styles['tb-button'], favoritesData: favoritesData })))));
};
export default SlideMedia;
