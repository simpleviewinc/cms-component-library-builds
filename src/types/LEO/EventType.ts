import {
	UdfObjType,
	GeoJson,
	BooleanBinaryType,
} from './LEOSharedTypes';
import { ListingType } from './ListingType';

// Some data types may need updating:
// All types taken from `cms-core/plugins/events/apis/event.js`
// and updated to best match the actual api res
export type EventType = {
  _id: string;
  eventid?: string;
  recId?: string;
  recid: string;
  title: string;
  active: BooleanBinaryType;
  title_sort?: string;
  cms_title?: string;
  cms_title_sort?: string;
  description?: string;
  eventtypeid?: number;
  eventTypeId?: number;
  primarycatid?: number;
  typeName?: string;
  typename?: string;
  linkurl?: string;
  email?: string;
  featured?: BooleanBinaryType;
  rank?: number;
  occurrences?: number;
  recurtype?: number;
  recurrence?: string;
  interval?: number;
  dates?: {
    eventdate?: string;
    eventDate?: string;
  }[];
  startdate?: string;
  startDate?: string;
  enddate?: string;
  endDate?: string;
  starttime?: string;
  startTime?: string;
  endtime?: string;
  endTime?: string;
  startTimeIso?: string;
  endTimeIso?: string;
  publishstartdate?: string;
  publishstarttime?: string;
  month?: number;
  week?: number;
  day?: number;
  weekday?: number;
  times?: string;
  endtype?: number;
  daymask?: number;
  date?: string;
  nextDate?: string;
  expired?: BooleanBinaryType;
  past?: BooleanBinaryType;
  neverexpire?: BooleanBinaryType;
  hostname?: string;
  location?: string;
  address1?: string;
  address2?: string;
  address3?: string;
  city?: string;
  state?: string;
  zip?: string;
  loc?: GeoJson;
  contact?: string;
  contactid?: number;
  contact_title?: string;
  contact_email?: string;
  contact_name?: string;
  contact_fname?: string;
  contact_lname?: string;
  phone?: string;
  admission?: string;
  acctid?: number;
  convention?: {
    oppid?: number;
    hostcompany?: string;
    hosturl?: string;
    roomattend?: number;
    showattend?: number;
    segcodeid?: number;
    segcode?: string;
    status?: string;
    status_type?: string;
    status_id?: number;
    has_convention_center?: BooleanBinaryType;
    facilities_raw: {
    listingid?: number;
      hq?: BooleanBinaryType;
      is_convention_center?: BooleanBinaryType;
    }[];
    primary_contact?: ContactType;
    planner_contact?: ContactType;
  };
  calendarid: number;
  categories?: {
    calendarid?: number;
    catid?: number;
    catname?: string;
    catId?: number;
    catName?: string;
  }[];
	media?: {
		mediafile?: string;
		mediaurl?: string;
		mediatype?: string;
		sortorder?: number;
		focal_point?: {
			x: number;
			y: number;
		};
		mediadesc?: string;
		mediacopyright?: string;
	}[];
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	_media?: { [key: string]: any }[];
	udfs?: UdfObjType[];
	udfs_object?: { [key: string]: UdfObjType };
	updated?: string;
	primary_site: string;
	sites: string[];
	detail_type?: string;
	locale?: string;
	locale_related?: {
		recid?: string;
		locale?: string;
	}[];
	filter_tags?: string[];
	_num?: number;
	polling_engine_id?: string;
	ticketmaster?: {
		minPrice?: string;
		maxPrice?: string;
		currency?: string;
		onsaleStartDateTime?: string;
		onsaleEndDateTime?: string;
		classificationSegmentId?: string;
		classificationSegment?: string;
		classificationGenreId?: string;
		classificationGenre?: string;
		classificationSubGenreId?: string;
		classificationSubGenre?: string;
		classificationTypeId?: string;
		classificationType?: string;
		classificationSubTypeId?: string;
		classificationSubType?: string;
		eventStatus?: string;
		transactable?: string;
		hotEvent?: string;
		apiOnSaleStartDateTime?: string;
		pleaseNote?: string;
		accessibilityInfo?: string;
		promoters?: {
			name?: string;
			description?: string;
		};
		attractions?: {
			attractionId?: string;
			attractionName?: string;
			attractionUrl?: string;
			attractionImageUrl?: string;
		};
	};
	etix?: {
		activityType?: string;
		category?: string;
		subcategory?: string;
		purchaseURL?: string;
		performanceImage?: string;
		reserverURL?: string;
		startTime?: string;
		publicAnnounceTime?: string;
		onSaleTime?: string;
		offSaleTime?: string;
		doorsOpenTime?: string;
		minPrice?: number;
		maxPrice?: number;
		currency?: string;
		status?: string;
		preSaleStartTime?: string;
		preSaleEndTime?: string;
		eventSeriesId?: string;
		eventSeriesName?: string;
	};
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	_absolute_urls?: any;
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	custom?: { [key: string]: any };
	longitude?: number;
	latitude?: number;
	primaryMedia?: string;
	nextDateMoment?: string;
	endDateMoment?: string;
	startDateMoment?: string;
	dateMoment?: string;
	teaser?: string;
	amp_url?: string;
	absolute_primary_url?: string;
	absolute_url?: string;
	absoluteUrl?: string;
	genericUrl?: string;
	url?: string;
	slug?: string;
	absolute_urls?: string[];
	listing?: ListingType;
	host?: ListingType;
	id?: string;
};

type ContactType = {
	contact_id?: number;
	company?: string;
	title?: string;
	name?: string;
	address1?: string;
	address2?: string;
	address3?: string;
	city?: string;
	state?: string;
	zip?: string;
	country?: string;
	phone_alternate?: string;
	phone_primary?: string;
	phone_home?: string;
	phone_mobile?: string;
	phone_fax?: string;
	email?: string;
};
