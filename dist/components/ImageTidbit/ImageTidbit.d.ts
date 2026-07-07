import React from 'react';
import { SVComponentWithRef, DiscriminatedComponentUnion } from '../../types/shared';
export declare const imageTidbitComponentMap: {
    readonly default: ({ heading, hidePhotoCredit, className, description, credit, ref, ...otherProps }: import("./variants/DefaultImageTidbit").DefaultImageTidbitProps) => React.JSX.Element;
    readonly lodging: ({ heading, className, favoritesKey, rating, category, ref, ...otherProps }: import("./variants/LodgingImageTidbit").LodgingImageTidbitProps) => React.JSX.Element;
    readonly attraction: ({ heading, className, favoritesKey, region, rating, ref, ...otherProps }: import("./variants/AttractionImageTidbit").AttractionImageTidbitProps) => React.JSX.Element;
    readonly blog: ({ heading, className, teaser, ref, ...otherProps }: import("./variants/BlogImageTidbit").BlogImageTidbitProps) => React.JSX.Element;
    readonly event: ({ heading, className, favoritesKey, category, venue, nextDate, ref, ...otherProps }: import("./variants/EventImageTidbit").EventImageTidbitProps) => React.JSX.Element;
    readonly mediagallery: ({ heading, className, albumCount, description, ref, ...otherProps }: import("./variants/MediaGalleryImageTidbit").MediaGalleryImageTidbitProps) => React.JSX.Element;
    readonly navItem: ({ heading, className, ref, ...otherProps }: import("./variants/ImageTidbitLayoutTemplate").ImageTidbitLayoutTemplateProps) => React.JSX.Element;
    readonly offer: ({ heading, className, favoritesKey, listing, startDate, endDate, ref, ...otherProps }: import("./variants/OfferImageTidbit").OfferImageTidbitProps) => React.JSX.Element;
    readonly restaurant: ({ heading, className, favoritesKey, category, rating, price, ref, ...otherProps }: import("./variants/RestaurantImageTidbit").RestaurantImageTidbitProps) => React.JSX.Element;
    readonly tour: ({ heading, className, favoritesKey, region, duration, ref, ...otherProps }: import("./variants/TourImageTidbit").TourImageTidbitProps) => React.JSX.Element;
    readonly trail: ({ heading, className, favoritesKey, region, distance, ref, ...otherProps }: import("./variants/TrailImageTidbit").TrailImageTidbitProps) => React.JSX.Element;
};
export type ImageTidbitProps = {
    /**
     * An option to hide or display the photo credit for the Default slide variant only.
     */
    hidePhotoCredit?: boolean;
} & SVComponentWithRef<'article'> & DiscriminatedComponentUnion<typeof imageTidbitComponentMap>;
/**
 * Image tidbits are used to display a small amount of information with an image.
 */
declare const ImageTidbit: ({ type, heading, className, hidePhotoCredit, ref, ...otherProps }: ImageTidbitProps) => React.JSX.Element;
export default ImageTidbit;
