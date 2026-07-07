import React from 'react';
import { faLocationDot } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import Button from '../../Button';
import ErrorBoundary from '../../ErrorBoundary';
import styles from '../LEOSlide.module.css';
const LEOSlideMapButton = ({ onViewOnMapClick, id, className = '', title = 'View On Map', ...args }) => {
    const classes = getClasses({
        classes: ['map-button', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const handleButtonClick = (e) => {
        e.preventDefault();
        onViewOnMapClick(id);
    };
    return (React.createElement(ErrorBoundary, { name: 'View On Map Button' },
        React.createElement(Button, { className: classes, size: 'small', variant: 'link', startIcon: { def: faLocationDot }, onClick: (e) => handleButtonClick(e), ...args }, title)));
};
export default LEOSlideMapButton;
