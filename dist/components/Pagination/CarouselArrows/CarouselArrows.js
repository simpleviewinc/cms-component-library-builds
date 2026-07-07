import React from 'react';
import { faAngleLeft as faAngleLeftSolid, faAngleRight as faAngleRightSolid, } from '@fortawesome/pro-solid-svg-icons';
import { faAngleLeft as faAngleLeftRegular, faAngleRight as faAngleRightRegular, } from '@fortawesome/pro-regular-svg-icons';
import Icon from '../../Icon';
import { getClasses } from '../../../lib/componentLib';
import ErrorBoundary from '../../ErrorBoundary';
import styles from './CarouselArrows.module.css';
/**
 * The slide pagination component is used to add previous and next buttons to an array of viewable data such as slides.
 * This component does not house logic and is just a navigaton piece with a function that will return either a `prev` or `next` string depending on the button clicked.
 */
const CarouselArrows = ({ className = '', size = 'small', variant = 'primary', prevIcon = {
    def: size === 'small' ? faAngleLeftRegular : faAngleLeftSolid,
}, nextIcon = {
    def: size === 'small' ? faAngleRightRegular : faAngleRightSolid,
}, isPrevDisabled, isNextDisabled, onButtonClick, ref: forwardedRef, ...props }) => {
    const classes = getClasses({
        classes: [
            'carousel-arrows',
            size,
            variant,
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const handleButtonClick = (e) => {
        const buttonTarget = e.target;
        if (buttonTarget.dataset.btnDirection === 'next' ||
            buttonTarget.dataset.btnDirection === 'prev') {
            onButtonClick(buttonTarget.dataset.btnDirection);
        }
    };
    return (React.createElement(ErrorBoundary, { name: 'CarouselArrows' },
        React.createElement("div", { ref: forwardedRef, className: classes, ...props },
            React.createElement("button", { className: styles['previous-button'], "aria-label": 'Previous Slide', "data-btn-direction": 'prev', disabled: isPrevDisabled, onClick: (e) => handleButtonClick(e) },
                React.createElement(Icon, { ...prevIcon, className: styles['previous-icon'], widthType: 'fixed', iconSize: 'md' })),
            React.createElement("button", { className: styles['next-button'], "aria-label": 'Next Slide', "data-btn-direction": 'next', disabled: isNextDisabled, onClick: (e) => handleButtonClick(e) },
                React.createElement(Icon, { ...nextIcon, className: styles['next-icon'], widthType: 'fixed', iconSize: 'md' })))));
};
export default CarouselArrows;
