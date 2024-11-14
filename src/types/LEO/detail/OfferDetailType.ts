import { LEODetailBaseType } from './LEODetailSharedTypes';

export type OfferDetailType = LEODetailBaseType & {
	venue?: string;
	dateRange?: string;
	weburl?: string;
};
