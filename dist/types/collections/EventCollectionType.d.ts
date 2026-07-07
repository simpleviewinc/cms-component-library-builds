import WidgetImageType from '../Widgets/ImageType';
export type EventCollectionType = {
    [index: string]: any;
    _id: string;
    recid: string | number;
    title: string;
    description?: string;
    startDate?: string;
    nextDate?: string;
    venue?: {
        _id: string;
        zip?: string;
        address1?: string;
        city?: string;
        state?: string;
        recid: string | number;
        title: string;
        primary_category?: {
            primary?: boolean;
            subcatid?: number;
            subcatname?: string;
            catname: string;
            catid: number;
        };
        id: string;
        detailURL?: string;
        genericUrl?: string;
        url: string;
        absolute_url?: string;
        isListing?: boolean;
        hasTripAdvisor?: boolean;
        hasYelp?: boolean;
    };
    recurrence?: string;
    location?: string;
    categories?: {
        catName: string;
        catId: string | number;
    }[];
    primarycatid?: string | number;
    city?: string;
    accountId: number;
    link: {
        url: string;
    };
    asset?: {
        type: 'image' | 'video';
        resource: WidgetImageType['resource'];
        alt_text?: string;
    };
    endDate?: string;
};
