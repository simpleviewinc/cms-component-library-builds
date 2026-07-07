import React, { useState } from 'react';
import { faImages } from '@fortawesome/sharp-regular-svg-icons';
import ErrorBoundary from '../../../ErrorBoundary';
import { getClasses } from '../../../../lib/componentLib';
import LightboxMedia from '../../../LightboxMedia/LightboxMedia';
import LightboxButton from '../../../LightboxButton';
import Image from '../../../Image';
import FavoriteButton from '../../../FavoriteButton';
import ShareButton from '../../../ShareButton';
import ExpandButton from '../../../ExpandButton';
import { Text } from '../../../Text';
import styles from './LEOHeaderLayout.module.css';
/**
 * To be used in the LEO Detail component. This is the layout for the header content of a LEO detail page.
 *
 *  The following are some of the CSS variables can be utilized for easy conditional rendering to override default styles:
 * - `--leo-header-min-height-override` overrides the minimum height of the LEO Header.
 * - `--leo-header-content-wrapper-margin-inline-override` overrides the inline padding of the LEO Header content.
 * - `--leo-header-content-wrapper-margin-block-override` overrides the block padding of the LEO Header content.

 * - `--leo-header-title-font-size-override` overrides the title font size.
 * - `--leo-header-title-letter-spacing-override` overrides the title letter spacing.
 * - `--leo-header-title-line-height-override` overrides the title line height.
 * - `--leo-header-title-font-weight-override` overrides the title font weight.
 */
const emptyMedia = [];
const LEOHeaderLayout = ({ media = emptyMedia, id, favoritesKey, asset, aspectRatio, title, shareButtonProps, style, children, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['leo-header-layout', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const [isOpen, setIsOpen] = useState(false);
    const mainAsset = asset || media[0];
    return (React.createElement(ErrorBoundary, { name: 'LEO Header Layout' },
        React.createElement("div", { ref: ref, className: classes, style: {
                '--leo-header-asset-aspect-ratio': `${aspectRatio}`,
                ...style,
            }, ...otherProps },
            React.createElement("div", { className: styles['header-wrapper'] },
                React.createElement("div", { className: styles['cta-wrapper'] },
                    id && favoritesKey && (React.createElement(FavoriteButton, { favoritesData: {
                            id,
                            type: favoritesKey,
                        } })),
                    React.createElement(ShareButton, { colorVariant: 'dark', popoverArgs: {
                            placement: {
                                anchor: 'relative',
                                position: 'bottom',
                                alignment: 'end',
                                gap: 5,
                            },
                            dismiss: 'auto',
                        }, ...shareButtonProps })),
                React.createElement("div", { className: styles['content-wrapper'] },
                    React.createElement(Text, { className: styles.title, variant: 'displayXs', as: 'h1' }, title),
                    children),
                React.createElement("div", { className: styles['image-wrapper'] },
                    React.createElement("div", { className: styles.image }, mainAsset && (React.createElement(Image, { defaultSource: mainAsset.defaultSource, id: mainAsset.id, altText: mainAsset.altText, sources: mainAsset.sources, credit: mainAsset.credit }))),
                    media.length > 0 && (React.createElement(React.Fragment, null,
                        React.createElement(LightboxButton, { className: styles['lightbox-expand-button'], isOpen: isOpen, setIsOpen: setIsOpen, customButton: React.createElement(ExpandButton, { icon: faImages }) }, `(${media.length})`),
                        React.createElement(LightboxMedia, { isOpen: isOpen, setIsOpen: setIsOpen, media: media.length === 1
                                ? {
                                    kind: 'image',
                                    id: media[0].id,
                                    defaultSource: media[0]
                                        .defaultSource,
                                    caption: media[0].caption,
                                    credit: media[0].credit,
                                }
                                : {
                                    kind: 'slider',
                                    showDots: false,
                                    isOpen: true,
                                    items: media.map(({ id: _id, defaultSource, caption, credit, }) => ({
                                        _id,
                                        source: defaultSource === null || defaultSource === void 0 ? void 0 : defaultSource.url,
                                        type: 'image',
                                        defaultImage: defaultSource === null || defaultSource === void 0 ? void 0 : defaultSource.url,
                                        caption,
                                        credit,
                                    })),
                                } }))))))));
};
export default LEOHeaderLayout;
