import React from 'react';
import { getClasses } from '../../lib/componentLib';
import LodgingPostcard from './variants/LodgingPostcard';
import AttractionPostcard from './variants/AttractionPostcard';
import BlogPostcard from './variants/BlogPostcard';
import EventPostcard from './variants/EventPostcard';
import MediaGalleryPostcard from './variants/MediaGalleryPostcard';
import NavItemPostcard from './variants/NavItemPostcard';
import OfferPostcard from './variants/OfferPostcard';
import RestaurantPostcard from './variants/RestaurantPostcard';
import DefaultPostcard from './variants/DefaultPostcard';
import TourPostcard from './variants/TourPostcard';
import TrailPostcard from './variants/TrailPostcard';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Postcard.module.css';
export const postcardComponentMap = {
    default: DefaultPostcard,
    lodging: LodgingPostcard,
    attraction: AttractionPostcard,
    blog: BlogPostcard,
    event: EventPostcard,
    mediagallery: MediaGalleryPostcard,
    navItem: NavItemPostcard,
    offer: OfferPostcard,
    restaurant: RestaurantPostcard,
    tour: TourPostcard,
    trail: TrailPostcard,
};
const Postcard = ({ heading = 2, hidePhotoCredit = false, hidePhotoCreditIcon = false, className = '', ref, ...otherProps }) => {
    const { type } = otherProps;
    const classes = getClasses({
        classes: ['postcard', 'slide', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const sharedProps = {
        heading,
        className: classes,
        ref,
        ...otherProps,
    };
    if (type in postcardComponentMap) {
        const Component = postcardComponentMap[type];
        return (React.createElement(ErrorBoundary, { name: `Cover (${type})` },
            React.createElement(Component, { ...sharedProps })));
    }
    return (React.createElement(ErrorBoundary, { name: 'Slide Postcard' },
        React.createElement(DefaultPostcard, { ...sharedProps, hidePhotoCredit: hidePhotoCredit, hidePhotoCreditIcon: hidePhotoCreditIcon })));
};
export default Postcard;
