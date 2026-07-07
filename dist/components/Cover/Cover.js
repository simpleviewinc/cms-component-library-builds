import React from 'react';
import { getClasses } from '../../lib/componentLib';
import LodgingCover from './variants/LodgingCover';
import AttractionCover from './variants/AttractionCover';
import BlogCover from './variants/BlogCover';
import EventCover from './variants/EventCover';
import MediaGalleryCover from './variants/MediaGalleryCover';
import NavItemCover from './variants/NavItemCover';
import OfferCover from './variants/OfferCover';
import RestaurantCover from './variants/RestaurantCover';
import DefaultCover from './variants/DefaultCover';
import TourCover from './variants/TourCover';
import TrailCover from './variants/TrailCover';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Cover.module.css';
export const coverComponentMap = {
    default: DefaultCover,
    lodging: LodgingCover,
    attraction: AttractionCover,
    blog: BlogCover,
    event: EventCover,
    mediagallery: MediaGalleryCover,
    navItem: NavItemCover,
    offer: OfferCover,
    restaurant: RestaurantCover,
    tour: TourCover,
    trail: TrailCover,
};
/**
 * Cover displays data as an image with a text overlay and features a zoom effect when hovered.
 *
 * The following are some of the CSS variables can be utilized for easy conditional rendering to override default styles:
 * - `--cover-min-height-override` overrides the minimum height of the Cover.
 * - `--cover-height-override` overrides the 100% height of the Cover.
 * - `--cover-border-radius-override` overrides the Cover's border radius
 * - `--cover-padding-inline-override` overrides the inline padding of the Cover.
 * - `--cover-padding-block-top-override` & `--cover-padding-block-bottom-override` overrides the block padding of the Cover.
 * - `--cover-color-override` overrides the font color of the Cover text.
 * - `--cover-details-max-width-override` overrides the width of the text content displayed in the Cover.
 *
 * - `--cover-bg-image-overlay-override` overrides the image overlay.
 * - `--cover-transition-override` overrides the hover transition of the Cover image.
 */
const Cover = ({ heading = 2, photoCredit = true, hidePhotoCreditIcon = false, className = '', ref, ...otherProps }) => {
    const { type } = otherProps;
    const classes = getClasses({
        classes: ['cover', 'slide', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const sharedProps = {
        heading,
        className: classes,
        ref,
        ...otherProps,
    };
    if (type && type in coverComponentMap && type !== 'default') {
        const Component = coverComponentMap[type];
        return (React.createElement(ErrorBoundary, { name: `Cover (${type})` },
            React.createElement(Component, { ...sharedProps })));
    }
    return (React.createElement(ErrorBoundary, { name: 'Slide Cover' },
        React.createElement(DefaultCover, { photoCredit: photoCredit, hidePhotoCreditIcon: hidePhotoCreditIcon, ...sharedProps })));
};
export default Cover;
