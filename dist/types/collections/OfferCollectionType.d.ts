export type OfferCollectionType = {
    _id: string;
    recid: string;
    title: string;
    categories?: {
        categoryid?: number;
        categoryname?: string;
    }[];
    description?: string;
    listings?: {
        _id: string;
        social?: {
            fieldname?: string;
            value?: string;
            smfieldid?: number;
            smserviceid?: number;
        }[];
        taoptin?: boolean;
        taid?: number;
        tacatid?: number;
        ares_siteid?: number;
        zip?: string;
        contact_email?: string;
        address1?: string;
        address2?: string;
        media?: {
            mediaid?: number;
            mediafile?: string;
            mediaurl?: string;
            sortorder?: number;
            mediathumburl?: string;
            medianame?: string;
            mediatype?: string;
            mediadesc?: string;
        }[];
        region?: string;
        typeid?: number;
        listing_keywords?: string;
        company?: string;
        listingudfs?: {
            listid?: number;
            name?: string;
            value?: any;
            digits?: number;
            fieldid?: number;
            typeid?: number;
            type?: string;
            value_raw?: any;
            value_string: string;
        }[];
        altphone?: string;
        accountudfs?: {
            listid?: number;
            name?: string;
            value?: any;
            digits?: number;
            fieldid?: number;
            typeid?: number;
            type?: string;
            value_raw?: any;
            value_string?: string;
        }[];
        description?: string;
        fullname?: string;
        city?: string;
        account_keywords?: string;
        acctid?: number;
        sortcompany?: string;
        typename?: string;
        state?: string;
        fname?: string;
        phoneext?: string;
        phone?: string;
        amenities_array?: {
            tabshortname?: string;
            amenitytabid?: number;
            value?: any;
            label?: string;
            shortname?: string;
            amenitygroupid?: number;
            digits?: number;
            fieldid?: number;
            typeid?: number;
            type?: string;
            value_raw?: any;
            value_string?: string;
            uniquename?: string;
        }[];
        recid: number;
        weburl?: string;
        status?: string;
        addressid?: number;
        offers_ids?: string[];
        email?: string;
        crmtracking?: {
            [index: string]: any;
        };
        country?: string;
        tollfree?: string;
        lname?: string;
        meetingrooms?: {
            roomname: string;
            roomid: string;
        }[];
        contactid?: number;
        addresstype?: string;
        statusid?: number;
        categories?: {
            primary: boolean;
            subcatid: number;
            subcatname: string;
            catname: string;
            catid: number;
        }[];
        threshold360id?: string;
        regionid?: number;
        social_object?: {
            [index: string]: {
                fieldname?: string;
                value?: string;
                smfieldid?: number;
                smserviceid?: number;
            }[];
        };
        listingudfs_object?: {
            [index: string]: {
                listid?: number;
                name?: string;
                value?: any;
                digits?: number;
                fieldid?: number;
                typeid?: number;
                type?: string;
                value_raw?: any;
                value_string?: string;
            };
        };
        accountudfs_object?: {
            [index: string]: {
                listid?: number;
                name?: string;
                value?: any;
                digits?: number;
                fieldid?: number;
                typeid?: number;
                type?: string;
                value_raw?: any;
                value_string?: string;
            };
        };
        amenities?: {
            [index: string]: {
                tabshortname?: string;
                amenitytabid?: number;
                value?: any;
                label?: string;
                shortname?: string;
                amenitygroupid?: number;
                digits?: number;
                fieldid?: number;
                typeid?: number;
                type?: string;
                value_raw?: any;
                value_string?: string;
                uniquename?: string;
            };
        };
        updated?: string;
        contacttitle?: string;
        title?: string;
        alpha?: string;
        loc?: {
            type: string;
            coordinates: [number, number];
        };
        sites?: string[];
        primary_site?: string;
        rankorder?: number;
        primary_category?: {
            primary: boolean;
            subcatid: number;
            subcatname: string;
            catname: string;
            catid: number;
        };
        primarycatid?: number;
        primarysubcatid?: number;
        cms_title?: string;
        cms_title_sort?: string;
        primary_image_url?: string;
        primary_image_is_default?: boolean;
        filter_tags?: string[];
        qualityScore?: number;
        id?: string;
        detailURL?: string;
        genericUrl?: string;
        url?: string;
        absolute_url?: string;
        absolute_primary_url?: string;
        isListing?: boolean;
        longitude?: number;
        latitude?: number;
        hasTripAdvisor?: boolean;
        hasYelp?: boolean;
    }[];
    acctid?: number;
    link?: {
        url?: string;
    };
    asset?: {
        type?: string;
        resource?: {
            raw?: {
                resource_type?: string;
                format?: string;
                public_id?: string;
            };
        };
        alt_text?: string;
    };
};
