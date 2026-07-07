import React from 'react';
import Icon from '../../Icon';
import MapMarkerDefaultSVG from '../MapMarkerDefaultSVG';
export const GoogleMapMarkerIcon = ({ icon, }) => {
    if (typeof icon === 'object' && icon !== null && 'def' in icon) {
        return (React.createElement(Icon, { className: 'sv-map-marker-icon', ...icon, iconSize: 'custom', customSize: undefined, widthType: 'fixed' }));
    }
    return (React.createElement("div", { className: 'sv-map-marker-component' }, icon || MapMarkerDefaultSVG));
};
