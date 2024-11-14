import {
	LEODetailBaseType,
	LEODetailSocialType,
} from './LEODetailSharedTypes';

export type EventDetailType = LEODetailBaseType & {
	dateRange?: string;
	venue?: string;
	presentedBy?: string;
	price?: string;
	recurrence?: string;
	time?: string;
	email?: string;
	social?: LEODetailSocialType[];
	weburl?: string;
};
