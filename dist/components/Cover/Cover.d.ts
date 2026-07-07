import React from 'react';
import { SVComponentWithRef, DiscriminatedComponentUnion } from '../../types/shared';
export declare const coverComponentMap: {
    readonly default: ({ photoCredit, hidePhotoCreditIcon, heading, className, description, credit, ref, ...otherProps }: import("./variants/DefaultCover").DefaultCoverProps) => React.JSX.Element;
    readonly lodging: ({ heading, className, favoritesKey, region, rating, category, ref, ...otherProps }: import("./variants/LodgingCover").LodgingCoverProps) => React.JSX.Element;
    readonly attraction: ({ heading, className, favoritesKey, region, rating, category, ref, ...otherProps }: import("./variants/AttractionCover").AttractionCoverProps) => React.JSX.Element;
    readonly blog: ({ heading, className, category, ref, ...otherProps }: import("./variants/BlogCover").BlogCoverProps) => React.JSX.Element;
    readonly event: ({ heading, className, favoritesKey, venue, nextDate, category, ref, ...otherProps }: import("./variants/EventCover").EventCoverProps) => React.JSX.Element;
    readonly mediagallery: ({ heading, className, albumCount, description, ref, ...otherProps }: import("./variants/MediaGalleryCover").MediaGalleryCoverProps) => React.JSX.Element;
    readonly navItem: ({ heading, className, ref, ...otherProps }: import("./variants/CoverLayoutTemplate").CoverLayoutTemplateProps) => React.JSX.Element;
    readonly offer: ({ heading, className, favoritesKey, listing, startDate, endDate, ref, ...otherProps }: import("./variants/OfferCover").OfferCoverProps) => React.JSX.Element;
    readonly restaurant: ({ heading, className, favoritesKey, category, region, rating, price, ref, ...otherProps }: import("./variants/RestaurantCover").RestaurantCoverProps) => React.JSX.Element;
    readonly tour: ({ heading, className, favoritesKey, category, region, duration, ref, ...otherProps }: import("./variants/TourCover").TourCoverProps) => React.JSX.Element;
    readonly trail: ({ heading, className, favoritesKey, region, distance, difficulty, ref, ...otherProps }: import("./variants/TrailCover").TrailCoverProps) => React.JSX.Element;
};
export type CoverProps = {
    /**
     * Option to display in the photo credit sticker. The photoCredit will not show if no string is passed. Photo credit is only visible in the Default variant.
     */
    photoCredit?: boolean;
    /**
     * Option to show or hide the camera icon when using the photoCredit. Photo credit is only visible in the Default variant.
     */
    hidePhotoCreditIcon?: boolean;
} & SVComponentWithRef<'article'> & DiscriminatedComponentUnion<typeof coverComponentMap>;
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
declare const Cover: ({ heading, photoCredit, hidePhotoCreditIcon, className, ref, ...otherProps }: CoverProps) => React.JSX.Element;
export default Cover;
