import { LinkAsset } from '../components/Link';
import { DifficultyLevel } from '../components/DifficultySticker';
import { PriceRatingType } from '../components/PriceScale';
import { IconProps } from '../components/Icon';
import { ImageType } from './shared';
export type CategoryMap = {
    lodging: number[];
    restaurant: number[];
    attraction: number[];
    tour: number[];
};
export type IdType = number | string;
export type CategoryType = {
    id?: IdType;
    title: string;
    url?: string;
};
export type Difficulty = 'easy' | 'moderate' | 'difficult';
export type VariantTypes = 'lodging' | 'restaurant' | 'attraction' | 'tour' | 'trail' | 'event' | 'blog' | 'offer' | 'mediagallery' | 'navItem' | 'slide';
export type RatingType = {
    link: string;
    rating: number;
    image: string;
};
export type AssetType = {
    _id: string;
    type: 'image' | 'video';
    thumbnail?: string;
    videourl?: string;
    altText?: string;
    alt_text?: string;
    resource_raw?: {
        url: string;
        secure_url: string;
    };
};
export type BookingType = {
    booking_price_avg?: number;
    booking_price_total?: number;
    booking_full?: {
        property_id?: string;
        suppliers?: {
            redirect_url?: string;
            date_options?: {
                start_date?: string;
                end_date?: string;
                occupancies?: {
                    options?: {
                        rate?: {
                            total?: number;
                            average?: number;
                        };
                    }[];
                }[];
            }[];
        }[];
    };
};
export type AmenitiesType = {
    tabshortname?: string;
    amenitytabid?: number;
    valuearray?: string[] | [];
    value?: string;
    label?: string;
    shortname?: string;
    amenitygroupid?: number;
    digits?: number;
    fieldid?: number;
    typeid?: number;
    icon?: IconProps;
};
export type DataType = {
    [index: string]: any;
    asset: AssetType;
    type: Exclude<VariantTypes, keyof CategoryMap> | 'listing';
    title: string;
    recid?: number;
    subtitle?: string;
    link?: LinkAsset;
    cat?: CategoryType;
    primary_cat?: CategoryType;
    cats?: CategoryType[];
    subcats?: CategoryType[];
    venue?: CategoryType;
    region?: CategoryType;
    nextDate?: string;
    startDate?: string;
    endDate?: string;
    publishDate?: string;
    teaser?: string;
    description?: string;
    tickets_link?: string;
    rating?: RatingType;
    price?: {
        value: PriceRatingType;
        text?: string;
    };
    difficulty?: keyof typeof DifficultyLevel;
    distance?: string;
    time_range?: string;
    tags?: CategoryType[];
    listings?: CategoryType[];
    credit?: string;
    albumCount?: number;
    hasTripBuilder?: boolean;
    isDTN?: boolean;
    _id: string;
    media?: ImageType[];
    booking?: BookingType;
    amenities?: AmenitiesType[];
    ctaLabel?: string;
};
export type SocialMediaLinkType = {
    /**
     * Name of the social media site, e.g. "Facebook" or "Instagram"
     */
    social_network: string;
    /**
     * Unique ID
     */
    id: string;
    /**
     * Link to the social media site
     */
    link: LinkAsset;
    /**
     * Social media brand logo or icon
     */
    icon?: IconProps;
};
