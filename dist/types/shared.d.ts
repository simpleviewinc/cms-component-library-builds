import React, { DOMAttributes, ComponentProps, ComponentType } from 'react';
import type { LinkAsset, PostcardProps, PriceRatingType, SocialIconProps, IconProps } from '../components';
import type { Difficulty, RatingType } from './data-types';
export type SVComponent = {
    /**
     * Additional class names to add to the HTML elements `class` attribute.
     */
    className?: string;
    /**
     * Additional styles to add to the HTML elements `style` attribute.
     */
    style?: React.CSSProperties;
};
export type SVComponentWithChildren = SVComponent & {
    /**
     * The React children to render inside the component.
     */
    children?: React.ReactNode;
};
export type SVComponentWithRef<T extends React.ElementType = 'div'> = SVComponent & React.ComponentPropsWithRef<T>;
export type SVComponentWithChildrenAndRef<T extends React.ElementType = 'div'> = SVComponentWithChildren & React.ComponentPropsWithRef<T>;
export type DangerousHtml = string | DOMAttributes<HTMLElement>['dangerouslySetInnerHTML'];
export type HeadingType = 1 | 2 | 3 | 4 | 5 | 6;
export type ComponentMap = Record<string, React.ComponentType<any>>;
export type ComponentArgs<M extends ComponentMap> = {
    [K in keyof M]: ComponentProps<M[K]>;
};
export type Prettify<T> = {
    [K in keyof T]: T[K];
} & {};
export type WithAnyString<T> = T | (string & {});
export type DiscriminatedComponentUnion<M extends Record<string, ComponentType<any>>, T extends string = 'type', U extends keyof M = keyof M> = {
    [K in U]: ComponentProps<M[K]> & {
        [P in T]: K;
    };
}[U];
export interface MediaTypeBase {
    /**
     * Sets the `<source>` tag attributes
     *
     * - `imageURL` is used to fill the `srcset` attribute
     * - `minScreenWidth` is used to fill the `media` attribute
     * - `imageFormat` is used to fill the `type` attribute
     * - `width` and `height` are used to generate aspect ratio styles in the SlideMedia component. They are not used by the Image component directly.
     */
    sources?: {
        url?: string;
        minScreenWidth?: string;
        type?: 'avif' | 'webp' | 'jpg' | 'png' | 'apng' | 'gif';
        width?: number;
        height?: number;
    }[];
    /**
     * Sets the default `<img>` tag `src`, along with `width` and `height`, if they are provided
     *
     * A JPEG image is strongly recommended for the `defaultSource`
     */
    defaultSource: {
        url?: string;
        width?: number;
        height?: number;
    };
    /**
     * Sets the `alt` attribute of the `<img>` tag
     */
    altText?: string;
    /**
     * Sets the unique image id that can be used as a key.
     */
    id: string;
}
export type ImageType = MediaTypeBase & {
    /**
     * Sets the `loading` attribute of the `<img>` tag
     */
    loading?: 'lazy' | 'eager';
    /**
     * Sets the `width` and `height` attributes of the `<img>` tag
     */
    dimensions?: 'auto' | 'unset';
    /**
     * Photo credit for the image
     */
    credit?: string;
    /**
     * Caption relating to the image
     */
    caption?: string;
};
export type VideoType = MediaTypeBase & {
    coverImage?: ImageType;
};
export type MediaType = (VideoType & {
    type: 'video';
}) | (ImageType & {
    type: 'image';
});
export type BulletsFieldValueType = string | {
    value: string;
    id: number | string;
    icon?: IconProps;
}[];
export type BulletsFieldType = {
    type: string;
    label: string;
    value: BulletsFieldValueType;
};
export type BulletsGroupType = {
    title: string;
    fields: ({
        id: string | number;
    } & BulletsFieldType)[];
};
export type BulletsItemType = {
    groups: ({
        id: string | number;
    } & BulletsGroupType)[];
};
export type BulletsType = {
    items: ({
        id: string | number;
    } & BulletsItemType)[];
};
export type TermType = {
    title: string;
    url?: string;
};
export type SVSharedCollectionTypeBase = {
    /**
     * The title text to display as the heading.
     */
    title: string;
    /**
     * Optional link to wrap the content.
     */
    link?: LinkAsset;
    /**
     * Determines the heading tag associated with the title. This only affects the DOM and has no visual impact.
     */
    heading?: HeadingType;
    /**
     * The region object.
     */
    region?: TermType;
    /**
     * The distance to display.
     */
    distance?: string;
    /**
     * The difficulty to display.
     */
    difficulty?: Difficulty;
    /**
     * The category to display.
     */
    category?: TermType;
    /**
     * The rating to display.
     */
    rating?: RatingType;
    /**
     * Whether to display photo credit.
     */
    photoCredit?: boolean;
    /**
     * Whether to hide the photo credit icon.
     */
    hidePhotoCreditIcon?: boolean;
    /**
     * The description text to display.
     */
    description?: DangerousHtml;
    /**
     * The photo credit text to display.
     */
    credit?: string;
    /**
     * The venue object to display.
     */
    venue?: TermType;
    /**
     * The next date to display (typically for events).
     */
    nextDate?: string;
    /**
     * The listing object to display (typically for offers).
     */
    listing?: TermType;
    /**
     * The start date to display.
     */
    startDate?: string;
    /**
     * The end date to display.
     */
    endDate?: string;
    /**
     * The price rating to display.
     */
    price?: PriceRatingType;
    /**
     * The duration text to display.
     */
    duration?: string;
    /**
     * The teaser text to display (typically for blogs).
     */
    teaser?: DangerousHtml;
    /**
     * The album count to display (typically for media galleries).
     */
    albumCount?: number;
    /**
     * Unique identifier for the component instance.
     */
    id?: string;
    /**
     * Media asset (image or video) to display.
     */
    asset?: MediaType;
    /**
     * Key used for favorites/trip builder functionality. Key is typically: 'listing', 'event', offer', 'trail', etc.
     */
    favoritesKey?: string;
    /**
     * Whether trip builder features should be enabled.
     */
    hasTripBuilder?: boolean;
    /**
     * Whether to display sponsored label.
     */
    sponsored?: boolean;
    /**
     * Sticker component to overlay on the content.
     */
    sticker?: React.ReactNode;
    /**
     * The (usually external) website URL of the listing.
     */
    websiteUrl?: string;
    /**
     * Hours of operation or opening times of the listing
     */
    hoursOfOperation?: {
        days: string;
        hours: string;
    }[];
    /**
     * The trip advisor data for the listing
     */
    tripAdvisor?: {
        rating?: number;
        rankText?: string;
        reviewCount?: number;
        reviewLink?: string;
        ratingImage?: string;
    };
    /**
     * The social media names and URLs for the listing
     */
    social?: {
        name: SocialIconProps['socialName'];
        url: string;
    }[];
    /**
     * The longitude of the listing
     */
    longitude?: number;
    /**
     * The latitude of the listing
     */
    latitude?: number;
    /**
     * The address of the listing
     */
    address?: string;
    /**
     * The phone number of the listing
     */
    phone?: string;
    /**
     * The toll-free phone number of the listing
     */
    phoneTollFree?: string;
    /**
     * The email address of the listing
     */
    email?: string;
    /**
     * The amenities of the listing
     */
    amenities?: BulletsType['items'];
    /**
     * The meeting facilities of the listing
     */
    meetingFacilities?: BulletsType['items'];
    /**
     * The date range of the offer
     */
    dateRange?: string;
    /**
     * The person, sponsor or organisation that is presenting the event
     */
    presentedBy?: string;
    /**
     * A description of how often the event occurs
     */
    recurrence?: string;
    /**
     * The time of the event
     */
    time?: string;
    /**
     * Listings/offers/events/other items that are related to this listing. Primarily
     * used to represent as a list of Postcard components in the listing accordion.
     */
    similar?: {
        id: string | number;
        subtitle: string;
        items: PostcardProps[];
    }[];
    /**
     * Booking information for the listing
     */
    booking?: {
        /**
         * Average cost of making a booking for this listing
         */
        averagePrice?: number;
        /**
         * Number of deals available for this listing
         */
        numberOfDeals?: number;
        /**
         * Details about the supplier offering bookings for this listing
         */
        supplier?: {
            url: string;
        };
    };
    /**
     * The label to display before the average rate price,
     * e.g. "Starting At"
     */
    rateLabel?: string;
    /**
     * The special features of the listing
     */
    bulletItems?: Exclude<BulletsFieldValueType[number], string>[];
    /**
     * Options to dictate the event ticket buttons.
     */
    tickets?: {
        url?: string;
        /**
         * Option to add custom label to "Buy Tickets" button
         */
        text?: string;
        upgrades?: {
            /**
             * Optional link to purchase event ticket upgrades
             */
            url?: string;
            /**
             * Option to add custom label to "Ticket Upgrades" button
             */
            text?: string;
        };
    };
};
