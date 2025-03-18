import Amenities, { AmenitiesProps } from './layout/Amenities';
import HeaderText, { HeaderTextProps } from './layout/HeaderText';
import HoursOpen, { HoursOpenProps } from './layout/HoursOpen';
import SidebarDetail, {
	SidebarDetailProps,
} from './layout/SidebarDetail';
import SidebarTextDetail, {
	SidebarTextDetailProps,
} from './layout/SidebarTextDetail';
import SidebarListingContactDetails, {
	SidebarListingContactDetailsProps,
} from './layout/SidebarListingContactDetails';
import Socials, { SocialsProps } from './layout/Socials';
import TripAdvisorReviews, {
	TripAdvisorReviewsProps,
} from './layout/TripAdvisorReviews';
import UrlButton, { UrlButtonProps } from './layout/UrlButton';
import LEODetailLayout, {
	LEODetailLayoutProps,
} from './layout/LEODetailLayout/LEODetailLayout';
import LEODetail from './LEODetail';

export type {
	AmenitiesProps as LEODetailAmentiesType,
	HeaderTextProps as LEODetailHeaderTextType,
	HoursOpenProps as LEODetailHoursOpenType,
	SidebarTextDetailProps as LEODetailSidebarTextDetailType,
	SidebarDetailProps as LEODetailSidebarDetailType,
	SidebarListingContactDetailsProps as LEODetailSidebarListingContactDetailsType,
	SocialsProps as LEODetailSocialsType,
	TripAdvisorReviewsProps as LEODetailTripAdvisorReviewsType,
	UrlButtonProps as LEODetailUrlButtonType,
	LEODetailLayoutProps as LEODetailLayoutType,
};
export {
	Amenities as LEODetailAmenties,
	HeaderText as LEODetailHeaderText,
	HoursOpen as LEODetailHoursOpen,
	SidebarDetail as LEODetailSidebarDetail,
	SidebarTextDetail as LEODetailSidebarTextDetail,
	SidebarListingContactDetails as LEODetailSidebarListingContactDetails,
	Socials as LEODetailSocials,
	TripAdvisorReviews as LEODetailTripAdvisorReviews,
	UrlButton as LEODetailUrlButton,
	LEODetailLayout,
};

export type { LEODetailProps } from './LEODetail';
export default LEODetail;
