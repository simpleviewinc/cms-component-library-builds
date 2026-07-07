import { LEOUdfObjType } from './LEOSharedTypes';
import { ListingType } from './ListingType';
export type OfferType = {
    recid: string;
    source?: 'crm' | 'bookDirect';
    title: string;
    title_sort: string;
    cms_title?: string;
    cms_title_sort?: string;
    updated?: string;
    redeemstart?: string;
    redeemend?: string;
    poststart?: string;
    postend?: string;
    acctid?: number;
    description?: string;
    offerlink?: string;
    mediaid?: number;
    medianame?: string;
    mediatype?: string;
    mediafile?: string;
    mediathumbfile?: string;
    mediaurl?: string;
    mediathumburl?: string;
    media?: {
        mediaurl?: string;
        mediatype?: string;
        medianame?: string;
        sortorder?: number;
    }[];
    categories?: {
        categoryid?: number;
        categoryname?: string;
    }[];
    udfs?: LEOUdfObjType[];
    udfs_object?: {
        [key: string]: LEOUdfObjType;
    };
    crmtracking?: {
        [key: string]: string;
    };
    primary_site: string;
    sites: string[];
    locale_code?: string;
    locale_related?: {
        recid?: string;
        locale_code?: string;
    };
    qualityScore?: number;
    price?: number;
    price_high?: number;
    price_range?: string;
    rating?: number;
    reviewCount?: number;
    highlights?: string[];
    bookDirect?: {
        id: number;
        venue_name?: string;
        artist_name?: string;
        tags?: {
            id: number;
            name: string;
        };
        tickets_available?: number;
        currency_code?: string;
        dynamically_created?: boolean;
        manually_administered?: boolean;
    };
    filter_tags?: string[];
    _num?: number;
    listings?: ListingType[];
    listings_ids?: number[];
    custom?: {
        [key: string]: any;
    };
    personas_ids?: string[];
    absolute_urls?: string[];
    image?: string;
    teaser?: string;
    slug?: string;
    url?: string;
    detailURL?: string;
    absolute_primary_url?: string;
    amp_url?: string;
    printUrl?: string;
    redeemstartMoment?: string;
    redeemendMoment?: string;
    poststartMoment?: string;
    postendMoment?: string;
    couponid?: number;
};
