import { ListingType } from '../ListingType';
import { LEODetailBaseType, LEODetailSocialType } from './LEODetailSharedTypes';
export type EventDetailType = LEODetailBaseType & {
    dateRange?: string;
    venue?: ListingType;
    presentedBy?: string;
    price?: string;
    recurrence?: string;
    time?: string;
    email?: string;
    social?: LEODetailSocialType[];
    weburl?: string;
    phone?: string;
};
