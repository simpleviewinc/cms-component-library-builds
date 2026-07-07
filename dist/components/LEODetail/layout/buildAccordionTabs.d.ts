import React from 'react';
import { BulletsType, SVSharedCollectionTypeBase, DangerousHtml } from '../../../types/shared';
export declare function cleanAccordionTabs(tabs?: unknown | unknown[]): ({
    id: string;
    label: string;
    heading?: import("../../../types/shared").HeadingType;
    closedIcon?: import("../..").IconProps["def"];
    openIcon?: import("../..").IconProps["def"];
    disabled?: boolean;
} & import("../../../types/shared").SVComponent & {
    children?: React.ReactNode;
} & React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement>)[];
export declare const accordionTabFactory: {
    overview: ({ description }: {
        description?: DangerousHtml;
    }) => ({
        id: string;
        label: string;
        heading?: import("../../../types/shared").HeadingType;
        closedIcon?: import("../..").IconProps["def"];
        openIcon?: import("../..").IconProps["def"];
        disabled?: boolean;
    } & import("../../../types/shared").SVComponent & {
        children?: React.ReactNode;
    } & React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement>)[];
    map: ({ id, longitude, latitude, }: {
        id?: string | number;
        longitude?: number;
        latitude?: number;
    }) => ({
        id: string;
        label: string;
        heading?: import("../../../types/shared").HeadingType;
        closedIcon?: import("../..").IconProps["def"];
        openIcon?: import("../..").IconProps["def"];
        disabled?: boolean;
    } & import("../../../types/shared").SVComponent & {
        children?: React.ReactNode;
    } & React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement>)[];
    amenities: ({ amenities }: {
        amenities?: BulletsType["items"];
    }) => ({
        id: string;
        label: string;
        heading?: import("../../../types/shared").HeadingType;
        closedIcon?: import("../..").IconProps["def"];
        openIcon?: import("../..").IconProps["def"];
        disabled?: boolean;
    } & import("../../../types/shared").SVComponent & {
        children?: React.ReactNode;
    } & React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement>)[];
    meetingFacilities: ({ meetingFacilities, }: {
        meetingFacilities?: BulletsType["items"];
    }) => ({
        id: string;
        label: string;
        heading?: import("../../../types/shared").HeadingType;
        closedIcon?: import("../..").IconProps["def"];
        openIcon?: import("../..").IconProps["def"];
        disabled?: boolean;
    } & import("../../../types/shared").SVComponent & {
        children?: React.ReactNode;
    } & React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement>)[];
    similar: ({ similar, }: {
        similar?: SVSharedCollectionTypeBase["similar"];
    }) => ({
        id: string;
        label: string;
        heading?: import("../../../types/shared").HeadingType;
        closedIcon?: import("../..").IconProps["def"];
        openIcon?: import("../..").IconProps["def"];
        disabled?: boolean;
    } & import("../../../types/shared").SVComponent & {
        children?: React.ReactNode;
    } & React.ClassAttributes<HTMLDivElement> & React.HTMLAttributes<HTMLDivElement>)[];
};
