import React from 'react';
import { DiscriminatedComponentUnion, SVComponentWithChildrenAndRef } from '../../types/shared';
export declare const LEODetailVariants: {
    lodging: ({ description, region, category, address, phone, phoneTollFree, email, websiteUrl, tripAdvisor, social, longitude, latitude, amenities, meetingFacilities, similar, sidebarChildren, headerChildren, accordionTabs, className, ...otherProps }: Pick<import("../../types/shared").SVSharedCollectionTypeBase, "address" | "description" | "region" | "email" | "phone" | "amenities" | "category" | "websiteUrl" | "tripAdvisor" | "social" | "longitude" | "latitude" | "phoneTollFree" | "meetingFacilities" | "similar"> & {
        media?: import("../../types/shared").ImageType[];
        headerChildren?: import("./layout/LEOHeaderLayout/LEOHeaderLayout").LEOHeaderLayoutProps["children"];
        sidebarChildren?: import("./layout/LEOSidebarLayout/LEOSidebarLayout").LEOSidebarLayoutProps["children"];
        accordionTabs?: (import("..").AccordionTabProps & {
            children?: React.ReactNode;
        })[];
        defaultOpenAccordionTab?: import("..").AccordionProps["defaultOpen"];
    } & import("../../types/shared").SVComponent & {
        children?: React.ReactNode;
    } & React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement> & Omit<import("./layout/LEOSidebarLayout/LEOSidebarLayout").LEOSidebarLayoutProps, "children"> & Pick<import("../../types/shared").SVSharedCollectionTypeBase, "title" | "id" | "favoritesKey"> & {
        asset?: import("../../types/shared").ImageType;
        aspectRatio?: number;
        media?: import("../../types/shared").ImageType[];
        shareButtonProps?: Partial<import("..").ShareButtonProps>;
    } & React.HtmlHTMLAttributes<HTMLDivElement>) => React.JSX.Element;
    restaurant: ({ description, address, phone, phoneTollFree, email, region, category, websiteUrl, priceRating, hoursOfOperation, tripAdvisor, social, longitude, latitude, amenities, similar, sidebarChildren, headerChildren, accordionTabs, className, ...otherProps }: Pick<import("../../types/shared").SVSharedCollectionTypeBase, "address" | "description" | "region" | "email" | "phone" | "amenities" | "category" | "websiteUrl" | "hoursOfOperation" | "tripAdvisor" | "social" | "longitude" | "latitude" | "phoneTollFree" | "similar"> & {
        priceRating?: import("..").PriceRatingType;
    } & {
        media?: import("../../types/shared").ImageType[];
        headerChildren?: import("./layout/LEOHeaderLayout/LEOHeaderLayout").LEOHeaderLayoutProps["children"];
        sidebarChildren?: import("./layout/LEOSidebarLayout/LEOSidebarLayout").LEOSidebarLayoutProps["children"];
        accordionTabs?: (import("..").AccordionTabProps & {
            children?: React.ReactNode;
        })[];
        defaultOpenAccordionTab?: import("..").AccordionProps["defaultOpen"];
    } & import("../../types/shared").SVComponent & {
        children?: React.ReactNode;
    } & React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement> & Omit<import("./layout/LEOSidebarLayout/LEOSidebarLayout").LEOSidebarLayoutProps, "children"> & Pick<import("../../types/shared").SVSharedCollectionTypeBase, "title" | "id" | "favoritesKey"> & {
        asset?: import("../../types/shared").ImageType;
        aspectRatio?: number;
        media?: import("../../types/shared").ImageType[];
        shareButtonProps?: Partial<import("..").ShareButtonProps>;
    } & React.HtmlHTMLAttributes<HTMLDivElement>) => React.JSX.Element;
    event: ({ venue, dateRange, address, phone, phoneTollFree, email, websiteUrl, description, longitude, latitude, presentedBy, recurrence, time, social, price, sidebarChildren, headerChildren, accordionTabs, className, ...otherProps }: Pick<import("../../types/shared").SVSharedCollectionTypeBase, "address" | "time" | "description" | "email" | "phone" | "venue" | "websiteUrl" | "social" | "longitude" | "latitude" | "phoneTollFree" | "dateRange" | "presentedBy" | "recurrence"> & {
        price?: string;
    } & {
        media?: import("../../types/shared").ImageType[];
        headerChildren?: import("./layout/LEOHeaderLayout/LEOHeaderLayout").LEOHeaderLayoutProps["children"];
        sidebarChildren?: import("./layout/LEOSidebarLayout/LEOSidebarLayout").LEOSidebarLayoutProps["children"];
        accordionTabs?: (import("..").AccordionTabProps & {
            children?: React.ReactNode;
        })[];
        defaultOpenAccordionTab?: import("..").AccordionProps["defaultOpen"];
    } & import("../../types/shared").SVComponent & {
        children?: React.ReactNode;
    } & React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement> & Omit<import("./layout/LEOSidebarLayout/LEOSidebarLayout").LEOSidebarLayoutProps, "children"> & Pick<import("../../types/shared").SVSharedCollectionTypeBase, "title" | "id" | "favoritesKey"> & {
        asset?: import("../../types/shared").ImageType;
        aspectRatio?: number;
        media?: import("../../types/shared").ImageType[];
        shareButtonProps?: Partial<import("..").ShareButtonProps>;
    } & React.HtmlHTMLAttributes<HTMLDivElement>) => React.JSX.Element;
    tour: ({ description, address, phone, phoneTollFree, email, region, category, websiteUrl, duration, hoursOfOperation, tripAdvisor, social, longitude, latitude, sidebarChildren, headerChildren, accordionTabs, className, ...otherProps }: Pick<import("../../types/shared").SVSharedCollectionTypeBase, "address" | "description" | "region" | "email" | "phone" | "category" | "duration" | "websiteUrl" | "hoursOfOperation" | "tripAdvisor" | "social" | "longitude" | "latitude" | "phoneTollFree"> & {
        media?: import("../../types/shared").ImageType[];
        headerChildren?: import("./layout/LEOHeaderLayout/LEOHeaderLayout").LEOHeaderLayoutProps["children"];
        sidebarChildren?: import("./layout/LEOSidebarLayout/LEOSidebarLayout").LEOSidebarLayoutProps["children"];
        accordionTabs?: (import("..").AccordionTabProps & {
            children?: React.ReactNode;
        })[];
        defaultOpenAccordionTab?: import("..").AccordionProps["defaultOpen"];
    } & import("../../types/shared").SVComponent & {
        children?: React.ReactNode;
    } & React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement> & Omit<import("./layout/LEOSidebarLayout/LEOSidebarLayout").LEOSidebarLayoutProps, "children"> & Pick<import("../../types/shared").SVSharedCollectionTypeBase, "title" | "id" | "favoritesKey"> & {
        asset?: import("../../types/shared").ImageType;
        aspectRatio?: number;
        media?: import("../../types/shared").ImageType[];
        shareButtonProps?: Partial<import("..").ShareButtonProps>;
    } & React.HtmlHTMLAttributes<HTMLDivElement>) => React.JSX.Element;
    attraction: ({ description, region, category, address, phone, phoneTollFree, email, websiteUrl, hoursOfOperation, tripAdvisor, social, longitude, latitude, amenities, meetingFacilities, sidebarChildren, headerChildren, accordionTabs, className, similar, ...otherProps }: Pick<import("../../types/shared").SVSharedCollectionTypeBase, "address" | "description" | "id" | "region" | "email" | "phone" | "amenities" | "category" | "websiteUrl" | "hoursOfOperation" | "tripAdvisor" | "social" | "longitude" | "latitude" | "phoneTollFree" | "meetingFacilities" | "similar"> & {
        media?: import("../../types/shared").ImageType[];
        headerChildren?: import("./layout/LEOHeaderLayout/LEOHeaderLayout").LEOHeaderLayoutProps["children"];
        sidebarChildren?: import("./layout/LEOSidebarLayout/LEOSidebarLayout").LEOSidebarLayoutProps["children"];
        accordionTabs?: (import("..").AccordionTabProps & {
            children?: React.ReactNode;
        })[];
        defaultOpenAccordionTab?: import("..").AccordionProps["defaultOpen"];
    } & import("../../types/shared").SVComponent & {
        children?: React.ReactNode;
    } & React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement> & Omit<import("./layout/LEOSidebarLayout/LEOSidebarLayout").LEOSidebarLayoutProps, "children"> & Pick<import("../../types/shared").SVSharedCollectionTypeBase, "title" | "id" | "favoritesKey"> & {
        asset?: import("../../types/shared").ImageType;
        aspectRatio?: number;
        media?: import("../../types/shared").ImageType[];
        shareButtonProps?: Partial<import("..").ShareButtonProps>;
    } & React.HtmlHTMLAttributes<HTMLDivElement>) => React.JSX.Element;
    offer: ({ venue, dateRange, address, phone, phoneTollFree, email, websiteUrl, description, longitude, latitude, sidebarChildren, headerChildren, accordionTabs, className, ...otherProps }: Pick<import("../../types/shared").SVSharedCollectionTypeBase, "address" | "description" | "email" | "phone" | "venue" | "websiteUrl" | "longitude" | "latitude" | "phoneTollFree" | "dateRange"> & {
        media?: import("../../types/shared").ImageType[];
        headerChildren?: import("./layout/LEOHeaderLayout/LEOHeaderLayout").LEOHeaderLayoutProps["children"];
        sidebarChildren?: import("./layout/LEOSidebarLayout/LEOSidebarLayout").LEOSidebarLayoutProps["children"];
        accordionTabs?: (import("..").AccordionTabProps & {
            children?: React.ReactNode;
        })[];
        defaultOpenAccordionTab?: import("..").AccordionProps["defaultOpen"];
    } & import("../../types/shared").SVComponent & {
        children?: React.ReactNode;
    } & React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement> & Omit<import("./layout/LEOSidebarLayout/LEOSidebarLayout").LEOSidebarLayoutProps, "children"> & Pick<import("../../types/shared").SVSharedCollectionTypeBase, "title" | "id" | "favoritesKey"> & {
        asset?: import("../../types/shared").ImageType;
        aspectRatio?: number;
        media?: import("../../types/shared").ImageType[];
        shareButtonProps?: Partial<import("..").ShareButtonProps>;
    } & React.HtmlHTMLAttributes<HTMLDivElement>) => React.JSX.Element;
};
export type LEODetailProps = SVComponentWithChildrenAndRef & DiscriminatedComponentUnion<typeof LEODetailVariants> & React.HTMLAttributes<HTMLElement>;
/**
 * The LEO Detail displays data in set LEO layouts with an image, relevant text and accordion.
 */
declare const LEODetail: ({ type, className, ref, ...otherProps }: LEODetailProps) => React.JSX.Element;
export default LEODetail;
