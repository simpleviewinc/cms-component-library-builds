import React from 'react';
import { getClasses } from '../../lib/componentLib';
import LodgingSlide from './variants/LodgingSlide';
import AttractionSlide from './variants/AttractionSlide';
import EventSlide from './variants/EventSlide';
import OfferSlide from './variants/OfferSlide';
import RestaurantSlide from './variants/RestaurantSlide';
import TourSlide from './variants/TourSlide';
import ErrorBoundary from '../ErrorBoundary';
import styles from './LEOSlide.module.css';
export const LEOSlideVariants = {
    lodging: LodgingSlide,
    attraction: AttractionSlide,
    event: EventSlide,
    offer: OfferSlide,
    restaurant: RestaurantSlide,
    tour: TourSlide,
};
/**
 * The LEO Slide displays data for LEO layouts with an image with a text
 */
const LEOSlide = ({ type, sizeVariant = 'lg', className = '', ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'leo-slide',
            'slide',
            sizeVariant,
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const sharedProps = {
        className: classes,
        ...otherProps,
    };
    if (type in LEOSlideVariants) {
        const Component = LEOSlideVariants[type];
        return (React.createElement(ErrorBoundary, { name: `${type} LEO Slide` },
            React.createElement(Component, { ...sharedProps })));
    }
    return React.createElement(ErrorBoundary, { name: 'LEO Slide' });
};
export default LEOSlide;
