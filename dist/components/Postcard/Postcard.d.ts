import React from 'react';
import { SVComponentWithRef, DiscriminatedComponentUnion } from '../../types/shared';
export declare const postcardComponentMap: {
    readonly default: ({ heading, hidePhotoCredit, hidePhotoCreditIcon, className, description, ref, ...otherProps }: import("./variants/DefaultPostcard").DefaultPostcardProps) => React.JSX.Element;
    readonly lodging: ({ heading, className, favoritesKey, region, rating, category, ref, ...otherProps }: import("./variants/LodgingPostcard").LodgingPostcardProps) => React.JSX.Element;
    readonly attraction: ({ heading, className, favoritesKey, region, rating, category, ref, ...otherProps }: import("./variants/AttractionPostcard").AttractionPostcardProps) => React.JSX.Element;
    readonly blog: ({ heading, className, category, teaser, ref, ...otherProps }: import("./variants/BlogPostcard").BlogPostcardProps) => React.JSX.Element;
    readonly event: ({ heading, className, favoritesKey, category, venue, nextDate, ref, ...otherProps }: import("./variants/EventPostcard").EventPostcardProps) => React.JSX.Element;
    readonly mediagallery: ({ heading, className, albumCount, description, ref, ...otherProps }: import("./variants/MediaGalleryPostcard").MediaGalleryPostcardProps) => React.JSX.Element;
    readonly navItem: ({ heading, className, ref, ...otherProps }: import("./layout/PostcardLayout").PostcardLayoutProps) => React.JSX.Element;
    readonly offer: ({ heading, className, favoritesKey, listing, startDate, endDate, ref, ...otherProps }: import("./variants/OfferPostcard").OfferPostcardProps) => React.JSX.Element;
    readonly restaurant: ({ heading, className, favoritesKey, category, region, rating, price, ref, ...otherProps }: import("./variants/RestaurantPostcard").RestaurantPostcardProps) => React.JSX.Element;
    readonly tour: ({ heading, className, favoritesKey, category, region, duration, ref, ...otherProps }: import("./variants/TourPostcard").TourPostcardProps) => React.JSX.Element;
    readonly trail: ({ heading, className, favoritesKey, difficulty, region, distance, ref, ...otherProps }: import("./variants/TrailPostcard").TrailPostcardProps) => React.JSX.Element;
};
export type PostcardProps = SVComponentWithRef & DiscriminatedComponentUnion<typeof postcardComponentMap>;
declare const Postcard: ({ heading, hidePhotoCredit, hidePhotoCreditIcon, className, ref, ...otherProps }: PostcardProps) => React.JSX.Element;
export default Postcard;
