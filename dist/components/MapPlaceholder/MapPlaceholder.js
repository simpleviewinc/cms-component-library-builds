import React from 'react';
import { faLocationDot } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import Button from '../Button';
import Image from '../Image';
import styles from './MapPlaceholder.module.css';
/**
 * The MapPlaceholder component creates a placeholder for a map.
 *
 * The `children` passed in will be displayed only when the button
 * is clicked.
 *
 * A static image is used as a placeholder until the map is loaded.
 */
const MapPlaceholder = ({ buttonText = 'View Map', variant = 'primary', size = 'xlarge', startIcon = {
    def: faLocationDot,
}, placeholderImage, aspectRatio = [626, 980], children, className = '', ref, ...args }) => {
    const [isOpen, setIsOpen] = React.useState(false);
    const classes = getClasses({
        classes: ['map-placeholder', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'MapPlaceholder' },
        React.createElement("div", { className: classes, style: {
                '--aspect-ratio': `${aspectRatio[0]} / ${aspectRatio[1]}`,
            } }, isOpen ? (children) : (React.createElement(React.Fragment, null,
            placeholderImage ? (React.createElement("div", { className: styles['placeholder-image-wrapper'] },
                React.createElement(Image, { dimensions: 'unset', className: styles['placeholder-image'], ...placeholderImage }))) : null,
            React.createElement(Button, { ref: ref, className: `${styles['map-btn']} focus-visible-ring-brand-white`, onClick: () => setIsOpen(true), variant: variant, size: size, startIcon: startIcon, ...args }, buttonText))))));
};
export default MapPlaceholder;
