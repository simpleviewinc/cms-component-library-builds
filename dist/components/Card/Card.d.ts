import React from 'react';
import { SVComponentWithRef, DiscriminatedComponentUnion } from '../../types/shared';
export declare const cardComponentMap: {
    readonly default: ({ description, heading, photoCredit, hidePhotoCreditIcon, className, ref, ...otherProps }: import("./variants/DefaultCard").DefaultCardProps) => React.JSX.Element;
    readonly lodging: ({ category, rating, region, credit, favoritesKey, className, ref, ...otherProps }: import("./variants/LodgingCard").LodgingCardProps) => React.JSX.Element;
    readonly attraction: ({ region, category, rating, favoritesKey, heading, className, ref, ...otherProps }: import("./variants/AttractionCard").AttractionCardProps) => React.JSX.Element;
    readonly blog: ({ category, teaser, heading, className, ref, ...otherProps }: import("./variants/BlogCard").BlogCardProps) => React.JSX.Element;
    readonly event: ({ nextDate, category, venue, favoritesKey, heading, className, ref, ...otherProps }: import("./variants/EventCard").EventCardProps) => React.JSX.Element;
    readonly mediagallery: ({ albumCount, description, heading, className, ref, ...otherProps }: import("./variants/MediaGalleryCard").MediaGalleryCardProps) => React.JSX.Element;
    readonly navItem: ({ heading, className, ref, ...otherProps }: import("./variants/CardLayoutTemplate").CardLayoutTemplateProps) => React.JSX.Element;
    readonly offer: ({ listing, startDate, endDate, favoritesKey, heading, className, ref, ...otherProps }: import("./variants/OfferCard").OfferCardProps) => React.JSX.Element;
    readonly restaurant: ({ region, rating, category, price, heading, favoritesKey, className, ref, ...otherProps }: import("./variants/RestaurantCard").RestaurantCardProps) => React.JSX.Element;
    readonly tour: ({ region, category, duration, favoritesKey, heading, className, ref, ...otherProps }: import("./variants/TourCard").TourCardProps) => React.JSX.Element;
    readonly trail: ({ difficulty, region, distance, favoritesKey, heading, className, ref, ...otherProps }: import("./variants/TrailCard").TrailCardProps) => React.JSX.Element;
};
export type CardProps = {
    /**
     * Option to show or hide the camera icon when using the photoCredit.
     */
    hidePhotoCreditIcon?: boolean;
} & SVComponentWithRef<'article'> & DiscriminatedComponentUnion<typeof cardComponentMap>;
/**
 * The Card component displays data as an image followed by text content. If a link is passed in, the entire card is clickable. If a video is passed in, clicking the video play button will make a video player appear in a lightbox.
 */
declare const Card: ({ heading, hidePhotoCreditIcon, className, ref, ...otherProps }: CardProps) => React.JSX.Element;
export default Card;
