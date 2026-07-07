import React from 'react';
import { DiscriminatedComponentUnion, SVComponentWithChildrenAndRef } from '../../types/shared';
export declare const LEOSlideVariants: {
    lodging: ({ id, booking, region, category, tripAdvisor, bulletItems, onViewOnMapClick, rateLabel, className, ...otherProps }: Pick<import("../../types/shared").SVSharedCollectionTypeBase, "link" | "title" | "id" | "heading" | "hasTripBuilder" | "favoritesKey"> & {
        assets: import("../../types/shared").ImageType[];
        contentLeft?: React.ReactNode;
        contentRight?: React.ReactNode;
        stickerContent?: React.ReactNode;
    } & import("../../types/shared").SVComponent & {
        children?: React.ReactNode;
    } & React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement> & Partial<Pick<import("./variants/LEOSlideMapButton").LEOMapButtonProps, "onViewOnMapClick">> & Pick<import("../../types/shared").SVSharedCollectionTypeBase, "region" | "booking" | "category" | "tripAdvisor" | "rateLabel" | "bulletItems">) => React.JSX.Element;
    attraction: ({ id, category, region, tripAdvisor, onViewOnMapClick, className, ...otherProps }: Pick<import("../../types/shared").SVSharedCollectionTypeBase, "link" | "title" | "id" | "heading" | "hasTripBuilder" | "favoritesKey"> & {
        assets: import("../../types/shared").ImageType[];
        contentLeft?: React.ReactNode;
        contentRight?: React.ReactNode;
        stickerContent?: React.ReactNode;
    } & import("../../types/shared").SVComponent & {
        children?: React.ReactNode;
    } & React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement> & Partial<Pick<import("./variants/LEOSlideMapButton").LEOMapButtonProps, "onViewOnMapClick">> & Pick<import("../../types/shared").SVSharedCollectionTypeBase, "region" | "category" | "tripAdvisor">) => React.JSX.Element;
    event: ({ nextDate, venue, category, tickets, className, ...otherProps }: Pick<import("../../types/shared").SVSharedCollectionTypeBase, "link" | "title" | "id" | "heading" | "hasTripBuilder" | "favoritesKey"> & {
        assets: import("../../types/shared").ImageType[];
        contentLeft?: React.ReactNode;
        contentRight?: React.ReactNode;
        stickerContent?: React.ReactNode;
    } & import("../../types/shared").SVComponent & {
        children?: React.ReactNode;
    } & React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement> & Pick<import("../../types/shared").SVSharedCollectionTypeBase, "tickets" | "venue" | "nextDate" | "category">) => React.JSX.Element;
    offer: ({ listing, startDate, endDate, className, ...otherProps }: Pick<import("../../types/shared").SVSharedCollectionTypeBase, "link" | "title" | "id" | "heading" | "hasTripBuilder" | "favoritesKey"> & {
        assets: import("../../types/shared").ImageType[];
        contentLeft?: React.ReactNode;
        contentRight?: React.ReactNode;
        stickerContent?: React.ReactNode;
    } & import("../../types/shared").SVComponent & {
        children?: React.ReactNode;
    } & React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement> & Pick<import("../../types/shared").SVSharedCollectionTypeBase, "listing" | "startDate" | "endDate">) => React.JSX.Element;
    restaurant: ({ id, category, region, tripAdvisor, price, onViewOnMapClick, bulletItems, className, ...otherProps }: Pick<import("../../types/shared").SVSharedCollectionTypeBase, "link" | "title" | "id" | "heading" | "hasTripBuilder" | "favoritesKey"> & {
        assets: import("../../types/shared").ImageType[];
        contentLeft?: React.ReactNode;
        contentRight?: React.ReactNode;
        stickerContent?: React.ReactNode;
    } & import("../../types/shared").SVComponent & {
        children?: React.ReactNode;
    } & React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement> & Partial<Pick<import("./variants/LEOSlideMapButton").LEOMapButtonProps, "onViewOnMapClick">> & Pick<import("../../types/shared").SVSharedCollectionTypeBase, "region" | "price" | "category" | "tripAdvisor" | "bulletItems">) => React.JSX.Element;
    tour: ({ region, category, duration, className, ...otherProps }: Pick<import("../../types/shared").SVSharedCollectionTypeBase, "link" | "title" | "id" | "heading" | "hasTripBuilder" | "favoritesKey"> & {
        assets: import("../../types/shared").ImageType[];
        contentLeft?: React.ReactNode;
        contentRight?: React.ReactNode;
        stickerContent?: React.ReactNode;
    } & import("../../types/shared").SVComponent & {
        children?: React.ReactNode;
    } & React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement> & Pick<import("../../types/shared").SVSharedCollectionTypeBase, "region" | "category" | "duration">) => React.JSX.Element;
};
export type LEOSlideProps = {
    /**
     * An option to set/override the size of the Slide. Small is column format, large is row format. Large will shift to share the small format when the viewport is mobile. Small will override the Large variant on desktop views.
     */
    sizeVariant?: 'sm' | 'md' | 'lg';
} & SVComponentWithChildrenAndRef & DiscriminatedComponentUnion<typeof LEOSlideVariants>;
/**
 * The LEO Slide displays data for LEO layouts with an image with a text
 */
declare const LEOSlide: ({ type, sizeVariant, className, ...otherProps }: LEOSlideProps) => React.JSX.Element;
export default LEOSlide;
