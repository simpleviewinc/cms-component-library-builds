import React, { useState } from 'react';
import { faExpand } from '@fortawesome/sharp-regular-svg-icons';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import Map, { MapProviders } from '../../Map';
import MapPlaceholder from '../../MapPlaceholder';
import LightboxButton from '../../LightboxButton';
import ExpandButton from '../../ExpandButton';
import LightboxMedia from '../../LightboxMedia/LightboxMedia';
import styles from '../TrailDetail.module.css';
const TrailMap = ({ latitude, longitude, useMapPlaceholder, hideMapExpandButton = false, mapProps = {
    provider: MapProviders.google,
    defaultCenter: {
        latitude,
        longitude,
    },
    zoom: 14,
}, mapExpandButtonText, mapExpandButtonIcon, mapPlaceholderProps = {
    buttonText: 'View Map',
    placeholderImage: {
        altText: 'Map Placeholder',
        defaultSource: {
            url: 'https://images.unsplash.com/photo-1478860409698-8707f313ee8b?q=80&h=980&auto=format&fit=crop',
        },
        id: 'placeholder',
    },
    variant: 'primary',
    startIcon: { def: faExpand },
}, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['trail-map', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const [isOpen, setIsOpen] = useState(false);
    const mapComponent = React.createElement(Map, { ...mapProps });
    const lightboxComponent = (React.createElement(React.Fragment, null,
        React.createElement(LightboxButton, { className: styles['lightbox-expand-button'], isOpen: isOpen, setIsOpen: setIsOpen, customButton: React.createElement(ExpandButton, { icon: mapExpandButtonIcon || faExpand }) }, `${mapExpandButtonText || 'View Trail Map'}`),
        React.createElement(LightboxMedia, { isOpen: isOpen, setIsOpen: setIsOpen, media: mapComponent })));
    return (React.createElement(ErrorBoundary, { name: 'Trail Map' },
        React.createElement("div", { ref: ref, className: classes, ...otherProps }, useMapPlaceholder ? (React.createElement(MapPlaceholder, { ...mapPlaceholderProps },
            mapComponent,
            hideMapExpandButton !== true &&
                lightboxComponent)) : (React.createElement(React.Fragment, null,
            mapComponent,
            hideMapExpandButton !== true &&
                lightboxComponent)))));
};
export default TrailMap;
