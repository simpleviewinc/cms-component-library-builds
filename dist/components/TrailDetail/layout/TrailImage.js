import React, { useState } from 'react';
import { faImages } from '@fortawesome/sharp-regular-svg-icons';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import LightboxMedia from '../../LightboxMedia/LightboxMedia';
import Image from '../../Image';
import LightboxButton from '../../LightboxButton';
import ExpandButton from '../../ExpandButton';
import styles from '../TrailDetail.module.css';
const TrailImage = ({ sliderMedia, asset, imageExpandButtonText, imageExpandButtonIcon, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['trail-image', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const [isOpen, setIsOpen] = useState(false);
    const slideCount = (sliderMedia === null || sliderMedia === void 0 ? void 0 : sliderMedia.kind) === 'slider'
        ? sliderMedia.items.length
        : (sliderMedia === null || sliderMedia === void 0 ? void 0 : sliderMedia.kind) === 'image'
            ? 1
            : 0;
    return (React.createElement(ErrorBoundary, { name: 'Trail Image' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps },
            React.createElement("div", { className: styles.image }, asset && (React.createElement(Image, { defaultSource: asset.defaultSource, id: asset.id, altText: asset.altText, sources: asset.sources, credit: asset.credit }))),
            sliderMedia && (React.createElement(React.Fragment, null,
                React.createElement(LightboxButton, { className: styles['lightbox-expand-button'], isOpen: isOpen, setIsOpen: setIsOpen, customButton: React.createElement(ExpandButton, { icon: imageExpandButtonIcon ||
                            faImages }) }, imageExpandButtonText || `(${slideCount})`),
                React.createElement(LightboxMedia, { isOpen: isOpen, setIsOpen: setIsOpen, media: sliderMedia })))),
        sliderMedia && (React.createElement(React.Fragment, null,
            React.createElement(LightboxButton, { className: styles['lightbox-expand-button'], isOpen: isOpen, setIsOpen: setIsOpen, customButton: React.createElement(ExpandButton, { icon: imageExpandButtonIcon || faImages }) }, imageExpandButtonText || `(${slideCount})`),
            React.createElement(LightboxMedia, { isOpen: isOpen, setIsOpen: setIsOpen, media: sliderMedia })))));
};
export default TrailImage;
