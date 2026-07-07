import React, { useMemo } from 'react';
import { getClasses } from '../../lib/componentLib';
import Lightbox from '../Lightbox';
import LightboxSlider from '../LightboxSlider';
import LightboxVideo from '../LightboxVideo';
import LightboxImage from './LightboxImage';
import ErrorBoundary from '../ErrorBoundary';
import styles from './LightboxMedia.module.css';
function resolveMediaContent(media) {
    if (React.isValidElement(media)) {
        return media;
    }
    switch (media.kind) {
        case 'slider': {
            const { kind, ...sliderProps } = media;
            return React.createElement(LightboxSlider, { ...sliderProps, isOpen: true });
        }
        case 'video': {
            const { kind, ...videoProps } = media;
            return React.createElement(LightboxVideo, { ...videoProps });
        }
        case 'image': {
            const { kind, ...imageProps } = media;
            return (React.createElement("div", null,
                React.createElement(LightboxImage, { ...imageProps })));
        }
    }
}
/**
 * The primary component for rendering media in lightboxes. This component can render a single video or image, or a slider depending on the data passed. Should be used in conjunction with the Lightbox Button as a trigger.
 */
const LightboxMedia = ({ media, isOpen, setIsOpen, className = '', ref, ...args }) => {
    const classes = getClasses({
        classes: ['lightbox-media', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const resolvedMedia = useMemo(() => resolveMediaContent(media), [media]);
    return (React.createElement(ErrorBoundary, { name: 'Lightbox Media' },
        React.createElement("div", { className: classes, ref: ref, ...args },
            React.createElement(Lightbox, { isOpen: isOpen, setIsOpen: setIsOpen }, resolvedMedia))));
};
export default LightboxMedia;
