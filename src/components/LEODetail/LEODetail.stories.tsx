import { Meta, StoryFn } from '@storybook/react-webpack5';
import React from 'react';
import LEODetail, {
	LEODetailVariants,
	LEODetailProps,
} from './LEODetail';
import {
	attractionDetailTestData,
	listingsDetailCategoryMap,
	lodgingDetailTestData,
	restaurantDetailTestData,
	tourDetailTestData,
} from '../../utils/test-data/LEO/detail/ListingDetailTestData';
import { eventDetailTestData } from '../../utils/test-data/LEO/detail/EventDetailTestData';
import { offerDetailTestData } from '../../utils/test-data/LEO/detail/OfferDetailTestData';
import { componentArgFactory } from '../../utils/utils';
import { ListingDetailType } from '../../types/LEO/detail/ListingDetailType';
import { createBulletsFromAmenityTree } from '../../stories/utils/createBulletsFromAmenityTree';
import { createBulletsFromMeetingFacilities } from '../../stories/utils/createBulletsFromMeetingFacilities';
import { OfferDetailType } from '../../types/LEO/detail/OfferDetailType';
import OfferDetail from './variants/OfferDetail';
import EventDetail from './variants/EventDetail';
import { EventDetailType } from '../../types/LEO/detail/EventDetailType';
import getComponentVariant from '../../stories/utils/getComponentVariant';
import createImageFromLeoMedia from '../../stories/utils/createImageFromLeoMedia';
import { isEventType, isOfferType } from '../../types/LEO/guards';
import { LEODetailSimilarType } from '../../types/LEO/detail/LEODetailSharedTypes';
import { PostcardProps } from '../Postcard';
import { SocialIconProps } from '../SocialIcon';

export default {
	title: 'Widgets/LEO Detail',
	component: LEODetail,
	parameters: {
		layout: 'fullscreen',
	},
} as Meta<typeof LEODetail>;

const Template: StoryFn<typeof LEODetail> = (args: LEODetailProps) => {
	return <LEODetail {...args} />;
};

const socialServiceMap: Record<string, SocialIconProps['socialName']> =
	{
		serviceid_4: 'facebook',
		serviceid_1: 'twitter-x',
		serviceid_2: 'youtube',
		serviceid_10: 'linkedin',
		serviceid_12: 'pinterest',
		serviceid_13: 'instagram',
		serviceid_17: 'snapchat',
	};

function createSimilarTabFromListingSimilar(
	listing: LEODetailSimilarType['data'],
): PostcardProps[] {
	const result: PostcardProps[] = [];

	for (const item of listing) {
		const common = {
			id: String(item.recid),
			title: item.title,
			hasTripBuilder: true,
			link: item.url ? { url: item.url } : undefined,
		};

		if (isOfferType(item)) {
			result.push({
				...common,
				type: 'offer',
				favoritesKey: 'offer',
				startDate: item.redeemstart,
				endDate: item.redeemend,
				listing: item.listings?.[0].title
					? {
							title: item.listings?.[0].title,
							url: item.listings?.[0].url,
					  }
					: undefined,

				asset: {
					...createImageFromLeoMedia(item),
					type: 'image',
				},
			});
		} else if (isEventType(item)) {
			result.push({
				...common,
				type: 'event',
				favoritesKey: 'event',
				asset: item.media?.[0] && {
					...createImageFromLeoMedia(item.media[0]),
					type: 'image',
				},
				nextDate: item.nextDate,
				venue: item.listing && {
					title: item.listing.title,
					url: item.listing.url,
				},
				category: item.categories?.[0] && {
					title: item.categories[0].catName ?? '',
				},
			});
		}
	}

	return result;
}

export const { createArgs: createListingArgs } = componentArgFactory(
	LEODetailVariants,
)<ListingDetailType>(
	({
		recid,
		title = '',
		description,
		media,
		primaryCategory,
		region,
		weburl,
		duration,
		address,
		phone,
		tollfree,
		email,
		hoursOfOperation,
		tripAdvisor,
		social,
		longitude,
		latitude,
		amenityTree,
		meetingfacility,
		priceScale,
		similar = [],
	}) => {
		const common = {
			id: String(recid),
			title,
			description,
			media,
			category: primaryCategory && {
				id: primaryCategory.catid,
				title: primaryCategory.subcatname,
			},
			region: region
				? {
						id: 0,
						title: region,
				  }
				: undefined,
			websiteUrl: weburl,
			duration,
			address,
			phone,
			phoneTollFree: tollfree,
			email,
			tripAdvisor,
			hoursOfOperation,
			social: social?.map(({ smserviceid, value }) => ({
				name: socialServiceMap[`serviceid_${smserviceid}`],
				url: value,
			})),
			longitude,
			latitude,
			amenities:
				amenityTree &&
				createBulletsFromAmenityTree(amenityTree),
			meetingFacilities:
				meetingfacility &&
				createBulletsFromMeetingFacilities(meetingfacility),
			priceRating: priceScale,
			similar: similar.map(
				({ title: similarSubtitle, data }) => ({
					id: similarSubtitle,
					subtitle: similarSubtitle,
					items: createSimilarTabFromListingSimilar(data),
				}),
			),
		};

		return {
			default: {
				...common,
			},
			lodging: {
				...common,
			},
			attraction: {
				...common,
			},
			restaurant: {
				...common,
			},
			offer: {
				...common,
			},
			event: {
				...common,
			},
			tour: {
				...common,
			},
		};
	},
	({ primaryCategory }) =>
		getComponentVariant({
			type: 'listing',
			listingsCategoryMap: listingsDetailCategoryMap,
			primaryCategory: primaryCategory?.catid,
		}),
);

export const { createArgs: createOfferArgs } = componentArgFactory({
	offer: OfferDetail,
})<OfferDetailType>(
	({
		recid,
		title = '',
		description,
		media,
		weburl,
		address,
		longitude,
		latitude,
		venue,
		dateRange,
	}) => ({
		offer: {
			id: String(recid),
			title,
			description,
			media,
			websiteUrl: weburl,
			address,
			longitude,
			latitude,
			venue: venue && {
				id: venue._id,
				title: venue.title,
			},
			dateRange,
		},
	}),
	() => 'offer',
);

export const { createArgs: createEventArgs } = componentArgFactory({
	event: EventDetail,
})<EventDetailType>(
	({
		recid,
		title = '',
		description,
		media,
		weburl,
		address,
		phone,
		email,
		longitude,
		latitude,
		venue,
		dateRange,
		presentedBy,
		recurrence,
		time,
		social,
		price,
	}) => ({
		event: {
			id: String(recid),
			title,
			description,
			media,
			websiteUrl: weburl,
			address,
			phone,
			email,
			longitude,
			latitude,
			venue: venue && {
				id: venue._id,
				title: venue.title,
			},
			dateRange,
			presentedBy,
			recurrence,
			time,
			social: social?.map(({ smserviceid, value }) => ({
				name: socialServiceMap[`serviceid_${smserviceid}`],
				url: value,
			})),
			price,
		},
	}),
	() => 'event',
);

export const Attraction = Template.bind({});
Attraction.args = {
	...createListingArgs(attractionDetailTestData),
};

export const Lodging = Template.bind({});
Lodging.args = {
	...createListingArgs(lodgingDetailTestData),
};

export const Restaurant = Template.bind({});
Restaurant.args = {
	...createListingArgs(restaurantDetailTestData),
};

export const Event = Template.bind({});
Event.args = {
	...createEventArgs(eventDetailTestData),
};

export const Tour = Template.bind({});
Tour.args = {
	...createListingArgs(tourDetailTestData),
};

export const Offer = Template.bind({});
Offer.args = {
	...createOfferArgs(offerDetailTestData),
};
