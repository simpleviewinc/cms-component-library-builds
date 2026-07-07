import { LEOUdfObjType, LEOAmenityDataType, LEOGeoJson, LEOBooleanBinaryType, LEOMediaType } from './LEOSharedTypes';
export type ListingType = {
    updated?: Date;
    _id?: string;
    social?: {
        fieldname?: string;
        value?: string;
        smfieldid?: number;
        smserviceid?: number;
    }[];
    ares_siteid?: string | number;
    taid?: number;
    wctid?: string | number;
    ares_endrange?: string;
    taoptin?: LEOBooleanBinaryType;
    address1?: string;
    address2?: string;
    address3?: string;
    zip?: string;
    contact_email?: string;
    media?: LEOMediaType[];
    primary_image_url?: string;
    primary_image_is_default?: boolean;
    region?: string;
    fax?: string;
    listing_keywords?: string;
    typeid?: number;
    company?: string;
    altphoneext?: string;
    dtn?: {
        edate?: Date;
        description?: string;
        mediaid?: number;
        rank?: number;
        sdate?: Date;
        showweb?: boolean;
        mobile?: boolean;
        categories?: {
            catid?: number;
        }[];
        subcategories?: {
            subcatid?: number;
        }[];
    };
    aresid?: string;
    altphone?: string;
    tacatid?: number;
    ares_startrange?: string;
    description?: string;
    fullname?: string;
    city?: string;
    account_keywords?: string;
    acctid?: number;
    parentid?: number | string;
    sortcompany?: string;
    typename?: string;
    rankorder?: number;
    state?: string;
    fname?: string;
    lname?: string;
    recid?: number;
    weburl?: string;
    phoneext?: string;
    meetingfacility?: {
        exhibitspace?: number;
        description?: string;
        exhibits?: number;
        ceiling?: number;
        imageurl?: string;
        largestroom?: number;
        tollfree?: string;
        totalsqft?: number;
        reception?: number;
        imagefile?: string;
        spacenotes?: string;
        theatre?: number;
        additional?: LEOAmenityDataType[];
        additional_object?: LEOAmenityDataType[];
        bigfile?: string;
        villas?: number;
        banquet?: number;
        numrooms?: number;
        booths?: number;
        bigurl?: string;
        suites?: number;
        classroom?: number;
        sleepingrooms?: number;
    };
    phone?: string;
    addressid?: number;
    email?: string;
    rankname?: string;
    country?: string;
    tollfree?: string;
    faxext?: string;
    rankid?: number | string;
    contactid?: number | string;
    addresstype?: string;
    statusid?: number | string;
    categories?: {
        primary?: LEOBooleanBinaryType;
        subcatid?: number;
        subcatname?: string;
        catname?: string;
        catid?: number;
    }[];
    primary_category?: {
        primary?: LEOBooleanBinaryType;
        subcatid?: number;
        subcatname?: string;
        catname?: string;
        catid?: number;
    };
    primarycatid?: number;
    primarysubcatid?: number;
    regionid?: number;
    title: string;
    cms_title?: string;
    cms_title_sort?: string;
    contacttitle?: string;
    alpha?: string;
    crmtracking?: {
        [key: string]: string;
    };
    tripadvisor?: {
        tatype?: string;
        taurl?: string;
        rating?: number;
        ratingimage?: string;
        rankstring?: string;
        reviews?: number;
        pricelevel?: string;
    };
    tripadvisor_checksum?: string;
    hasTripAdvisor?: boolean;
    hasYelp?: boolean;
    isListing?: boolean;
    primary_site?: string;
    sites?: string[];
    locale_code?: string;
    locale_related?: {
        recid?: number;
        locale_code?: string;
    }[];
    filter_tags?: string[];
    detail_type?: string;
    qualityScore?: number;
    yelpid?: string;
    yelp?: {
        id?: string;
        alias?: string;
        hash?: string;
        name?: string;
        url: string;
        photos?: string[];
        phone?: string;
        price?: string;
        rating?: number;
        review_count?: number;
        hours?: {
            day_long: string;
            day_short: string;
            opens?: {
                string: string;
                start: string;
                end: string;
                is_overnight: boolean;
            }[];
        }[];
    };
    threshold360id?: string;
    polling_engine_id?: string;
    jrs_booking_id?: string;
    meetingrooms?: {
        height?: string | number;
        listeningdevices?: string | number;
        reception?: string | number;
        theater?: string | number;
        width?: string | number;
        roomname?: string;
        roomid?: string | number;
        banquet?: string | number;
        booths?: string | number;
        classroom?: string | number;
        length?: string | number;
        sqft?: string | number;
        amphitheater?: string | number;
        udfs?: LEOUdfObjType[];
        udfs_object?: LEOUdfObjType[];
    }[];
    loc?: LEOGeoJson;
    listingudfs?: LEOUdfObjType[];
    listingudfs_object?: {
        [key: string]: LEOUdfObjType;
    };
    accountudfs?: LEOUdfObjType[];
    accountudfs_object?: {
        [key: string]: LEOUdfObjType;
    };
    amenities?: LEOAmenityDataType[];
    amenities_array?: LEOAmenityDataType[];
    donotpublishaddress?: LEOBooleanBinaryType;
    bookdirectid?: string;
    couponids?: number[];
    latitude?: number;
    longitude?: number;
    oncethereid?: number | string;
    bandwangovenueid?: number | string;
    eventids?: number[];
    custom?: {
        [key: string]: any;
    };
    status?: string;
    listing?: string;
    listingid?: number | string;
    locale?: string;
    detailURL?: string;
    genericUrl?: string;
    url?: string;
    absolute_url?: string;
    absolute_primary_url?: string;
    amp_url?: string;
    primary_image?: string;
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
    booking_price_avg?: number;
    booking_price_total?: number;
};
