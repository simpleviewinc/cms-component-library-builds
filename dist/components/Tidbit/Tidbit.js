import React from 'react';
import { getClasses } from '../../lib/componentLib';
import LodgingTidbit from './variants/LodgingTidbit';
import AttractionTidbit from './variants/AttractionTidbit';
import BlogTidbit from './variants/BlogTidbit';
import EventTidbit from './variants/EventTidbit';
import OfferTidbit from './variants/OfferTidbit';
import RestaurantTidbit from './variants/RestaurantTidbit';
import DefaultTidbit from './variants/DefaultTidbit';
import TourTidbit from './variants/TourTidbit';
import TrailTidbit from './variants/TrailTidbit';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Tidbit.module.css';
export const tidbitComponentMap = {
    default: DefaultTidbit,
    lodging: LodgingTidbit,
    attraction: AttractionTidbit,
    blog: BlogTidbit,
    event: EventTidbit,
    offer: OfferTidbit,
    restaurant: RestaurantTidbit,
    tour: TourTidbit,
    trail: TrailTidbit,
};
/**
 * The Tidbit component renders a subtitle, title, and description with a link, along with any pertinent information specific to the data type, such as trail difficulty or tour length.
 */
const Tidbit = ({ type, heading = 3, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['tidbit', 'slide', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const sharedProps = {
        heading,
        className: classes,
        ref,
        ...otherProps,
    };
    if (type in tidbitComponentMap) {
        const Component = tidbitComponentMap[type];
        return (React.createElement(ErrorBoundary, { name: `Tidbit (${type})` },
            React.createElement(Component, { ...sharedProps })));
    }
    return (React.createElement(ErrorBoundary, { name: 'Slide Tidbit' },
        React.createElement(DefaultTidbit, { ...sharedProps })));
};
export default Tidbit;
