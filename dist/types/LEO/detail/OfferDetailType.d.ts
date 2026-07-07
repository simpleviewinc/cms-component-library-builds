import { ListingType } from '../ListingType';
import { LEODetailBaseType } from './LEODetailSharedTypes';
export type OfferDetailType = LEODetailBaseType & {
    venue?: ListingType;
    dateRange?: string;
    weburl?: string;
};
