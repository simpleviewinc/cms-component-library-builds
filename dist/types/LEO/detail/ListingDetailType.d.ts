import { PriceRatingType } from '../../../components';
import { LEODetailAmenityTreeType, LEODetailBaseType, LEODetailHoursType, LEODetailMeetingFacilityType, LEODetailPrimaryCategoryType, LEODetailSimilarType, LEODetailSocialType, LEODetailTripAdvisorType } from './LEODetailSharedTypes';
export type ListingDetailType = LEODetailBaseType & {
    region?: string;
    primaryCategory?: LEODetailPrimaryCategoryType;
    weburl?: string;
    phone?: string;
    tollfree?: string;
    email?: string;
    hoursOfOperation?: LEODetailHoursType[];
    priceScale?: PriceRatingType;
    duration?: string;
    tripAdvisor?: LEODetailTripAdvisorType;
    social?: LEODetailSocialType[];
    amenityTree?: LEODetailAmenityTreeType[];
    meetingFacilities?: LEODetailAmenityTreeType[];
    similar?: LEODetailSimilarType[];
    meetingfacility?: LEODetailMeetingFacilityType;
};
