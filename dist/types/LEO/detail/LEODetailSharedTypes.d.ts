import { DangerousHtml, ImageType } from '../../shared';
import { EventType } from '../EventType';
import { LEOAmenityDataType } from '../LEOSharedTypes';
import { ListingType } from '../ListingType';
import { OfferType } from '../OfferType';
export type LEODetailBaseType = {
    title?: string;
    recid: string | number;
    media?: ImageType[];
    address?: string;
    description?: DangerousHtml;
    latitude?: number;
    longitude?: number;
    custom?: {
        [key: string]: any;
    };
};
export type LEODetailTripAdvisorType = {
    rating?: number;
    rankText?: string;
    reviewCount?: number;
    reviewLink?: string;
    ratingImage?: string;
};
export type LEODetailMeetingFacilityType = {
    [key: string]: any;
    additional?: (Omit<LEOAmenityDataType, 'valuearray' | 'uniquename' | 'listid'> & {
        valuearray?: LEOAmenityDataType['valuearray'];
    })[];
};
export type LEODetailPrimaryCategoryType = {
    catid: number;
    catname: string;
    subcatid: number;
    subcatname: string;
};
export type LEODetailSocialType = {
    fieldname: string;
    value: string;
    smfieldid: number;
    smserviceid: number;
};
export type LEODetailAmenityTreeType = {
    [key: string]: any;
    tabshortname: string;
    amenitytabname: string;
    altlabels?: {
        displayname: string;
        locale: string;
        value: string;
    }[];
    amenitytabid: number;
    sortorder: number;
    groups: {
        altlabels?: {
            displayname: string;
            locale: string;
            value: string;
        }[];
        amenitytabid: number;
        sortorder: number;
        amenitygroupname: string;
        amenitygroupid: number;
        fields: {
            sortorder: number;
            label: string;
            amenitygroupid: number;
            tabshortname: string;
            amenitytabid: number;
            fieldtype: string;
            numeric: boolean;
            shortname: string;
            array: boolean;
            fieldid: number;
            typeid: number;
            uniquename: string;
            doc: any;
            localeLabel: string;
            description?: string;
            altlabels?: {
                displayname: string;
                locale: string;
                value: string;
            }[];
            values?: {
                listid: number;
                listvalue: string;
                sortorder: number;
            }[];
        }[];
        hasDoc: boolean[];
    }[];
};
export type LEODetailHoursType = {
    days: string;
    hours: string;
};
export type LEODetailSimilarType = {
    title: string;
    data: Array<ListingType | OfferType | EventType>;
};
