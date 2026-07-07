import React from 'react';
import { getClasses } from '../../lib/componentLib';
import LodgingCard from './variants/LodgingCard';
import AttractionCard from './variants/AttractionCard';
import BlogCard from './variants/BlogCard';
import EventCard from './variants/EventCard';
import MediaGalleryCard from './variants/MediaGalleryCard';
import NavItemCard from './variants/NavItemCard';
import OfferCard from './variants/OfferCard';
import RestaurantCard from './variants/RestaurantCard';
import DefaultCard from './variants/DefaultCard';
import TourCard from './variants/TourCard';
import TrailCard from './variants/TrailCard';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Card.module.css';
export const cardComponentMap = {
    default: DefaultCard,
    lodging: LodgingCard,
    attraction: AttractionCard,
    blog: BlogCard,
    event: EventCard,
    mediagallery: MediaGalleryCard,
    navItem: NavItemCard,
    offer: OfferCard,
    restaurant: RestaurantCard,
    tour: TourCard,
    trail: TrailCard,
};
/**
 * The Card component displays data as an image followed by text content. If a link is passed in, the entire card is clickable. If a video is passed in, clicking the video play button will make a video player appear in a lightbox.
 */
const Card = ({ heading = 2, hidePhotoCreditIcon = true, className = '', ref, ...otherProps }) => {
    const { type } = otherProps;
    const classes = getClasses({
        classes: ['card', 'slide', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const sharedProps = {
        heading,
        className: classes,
        ref,
        ...otherProps,
    };
    if (type && type in cardComponentMap && type !== 'default') {
        const Component = cardComponentMap[type];
        return (React.createElement(ErrorBoundary, { name: `Card (${type})` },
            React.createElement(Component, { ...sharedProps })));
    }
    return (React.createElement(ErrorBoundary, { name: 'Slide Card' },
        React.createElement(DefaultCard, { hidePhotoCreditIcon: hidePhotoCreditIcon, ...sharedProps })));
};
export default Card;
