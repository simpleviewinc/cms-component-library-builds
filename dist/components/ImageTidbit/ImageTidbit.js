import React from 'react';
import { getClasses } from '../../lib/componentLib';
import LodgingImageTidbit from './variants/LodgingImageTidbit';
import AttractionImageTidbit from './variants/AttractionImageTidbit';
import BlogImageTidbit from './variants/BlogImageTidbit';
import EventImageTidbit from './variants/EventImageTidbit';
import OfferImageTidbit from './variants/OfferImageTidbit';
import RestaurantImageTidbit from './variants/RestaurantImageTidbit';
import DefaultImageTidbit from './variants/DefaultImageTidbit';
import TourImageTidbit from './variants/TourImageTidbit';
import TrailImageTidbit from './variants/TrailImageTidbit';
import NavItemImageTidbit from './variants/NavItemImageTidbit';
import MediaGalleryImageTidbit from './variants/MediaGalleryImageTidbit';
import ErrorBoundary from '../ErrorBoundary';
import styles from './ImageTidbit.module.css';
export const imageTidbitComponentMap = {
    default: DefaultImageTidbit,
    lodging: LodgingImageTidbit,
    attraction: AttractionImageTidbit,
    blog: BlogImageTidbit,
    event: EventImageTidbit,
    mediagallery: MediaGalleryImageTidbit,
    navItem: NavItemImageTidbit,
    offer: OfferImageTidbit,
    restaurant: RestaurantImageTidbit,
    tour: TourImageTidbit,
    trail: TrailImageTidbit,
};
/**
 * Image tidbits are used to display a small amount of information with an image.
 */
const ImageTidbit = ({ type, heading = 3, className = '', hidePhotoCredit, ref, ...otherProps }) => {
    const classes = getClasses({
        classes: ['image-tidbit', type, ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const sharedProps = {
        heading,
        className: classes,
        ref,
        ...otherProps,
    };
    if (type in imageTidbitComponentMap) {
        const Component = imageTidbitComponentMap[type];
        return (React.createElement(ErrorBoundary, { name: `Image Tidbit (${type})` },
            React.createElement(Component, { ...sharedProps })));
    }
    return (React.createElement(ErrorBoundary, { name: 'Slide Image Tidbit' },
        React.createElement(DefaultImageTidbit, { hidePhotoCredit: hidePhotoCredit, ...sharedProps })));
};
export default ImageTidbit;
