import { Meta, StoryFn } from '@storybook/react-webpack5';
import React, { useState } from 'react';
import { faBurger } from '@fortawesome/pro-solid-svg-icons';
import LEOSlide, { LEOSlideProps, LEOSlideVariants } from './LEOSlide';
import listingData from '../../utils/test-data/LEO/ListingTestData';
import eventData from '../../utils/test-data/LEO/EventTestData';
import offerData from '../../utils/test-data/LEO/OfferTestData';
import { componentArgFactory } from '../../utils/utils';
import { ListingType } from '../../types/LEO/ListingType';
import createImageFromLeoMedia from '../../stories/utils/createImageFromLeoMedia';
import { generateSources } from '../../hooks';
import { EventType } from '../../types/LEO/EventType';
import {
	SVSharedCollectionTypeBase,
	TermType,
} from '../../types/shared';
import { OfferType } from '../../types/LEO/OfferType';
import getComponentVariant from '../../stories/utils/getComponentVariant';
import { listingsDetailCategoryMap } from '../../utils/test-data/LEO/detail/ListingDetailTestData';

export default {
	title: 'Widgets/LEO Slide',
	component: LEOSlide,
	argTypes: {
		width: {
			control: {
				type: 'number',
				min: 100,
				max: 2000,
				step: 10,
			},
			description:
				'For Storybook testing only and is not a part of the Icon Tile compponent. Sets the max-width (px) of the parent container.',
		},
	},
} as Meta<typeof LEOSlide>;

type LEOSlideStoryArgs = LEOSlideProps & {
	width?: number;
};

const Template: StoryFn<LEOSlideStoryArgs> = (
	args: LEOSlideStoryArgs,
) => {
	const { width = 850, ...rest } = args;
	return (
		<div style={{ maxWidth: `${width}px` }}>
			<LEOSlide {...rest} />
		</div>
	);
};

const generateSourcesParams: Partial<
	Parameters<typeof generateSources>[0]
> = {
	defaultSize: {
		width: 768,
		aspect: 332 / 230,
	},
	sizes: [
		{
			minScreenWidth: '1024px',
			width: 2160,
			aspect: 332 / 230,
		},
		{
			minScreenWidth: '768px',
			width: 1024,
			aspect: 332 / 230,
		},
	],
	defaultFormat: 'jpg',
	formats: ['avif', 'webp', 'jpg'],
	gravity: { x: 1100, y: 600 },
};

function getBestAttractionCategory({
	primary_category: primaryCategory,
	categories,
}: ListingType): TermType | undefined {
	if (primaryCategory) {
		return {
			title: primaryCategory.subcatname || '',
		};
	}

	if (categories?.length) {
		const primaryListCategory =
			categories.find((category) => category.primary) ??
			categories[0];
		if (primaryListCategory) {
			return {
				title: primaryListCategory.subcatname || '',
			};
		}
	}

	return undefined;
}

export const { createArgs: createListingArgs } = componentArgFactory(
	LEOSlideVariants,
)<ListingType>(
	(props) => {
		const {
			recid,
			title,
			url,
			media = [],
			region,
			primary_category: primaryCategory,
			tripadvisor,
			amenities,
			booking_price_avg: bookingPriceAverage,
			booking_full: bookingFull,
			custom,
		} = props;

		const common = {
			id: String(recid),
			title,
			link: url ? { url } : undefined,
			assets: media.map((item) =>
				createImageFromLeoMedia(item, generateSourcesParams),
			),
			region: region
				? {
						id: region,
						title: region,
				  }
				: undefined,
			category: primaryCategory && {
				id: primaryCategory.subcatid || '',
				title: primaryCategory.subcatname || '',
			},
			tripAdvisor: tripadvisor
				? {
						rating: tripadvisor.rating,
						reviewLink: tripadvisor.taurl,
						ratingImage: tripadvisor.ratingimage,
				  }
				: undefined,
			bulletItems:
				amenities &&
				amenities.map(({ label, fieldid }) => ({
					id: fieldid,
					value: label,
					icon:
						label === 'Catering'
							? { def: faBurger }
							: undefined,
				})),
		};

		return {
			attraction: {
				...common,
				category: getBestAttractionCategory(props),
			},
			restaurant: {
				...common,
				price: custom?.price?.value,
			},
			tour: {
				...common,
				duration: custom?.time_range,
			},
			event: {
				...common,
			},
			offer: {
				...common,
			},
			lodging: {
				...common,
				booking: {
					averagePrice: bookingPriceAverage,
					numberOfDeals: 4,
					supplier: bookingFull?.suppliers?.[0]?.redirect_url
						? {
								url: bookingFull.suppliers[0]
									.redirect_url,
						  }
						: undefined,
				},
			},
		};
	},
	({ primary_category: primaryCategory }) =>
		getComponentVariant({
			type: 'listing',
			listingsCategoryMap: listingsDetailCategoryMap,
			primaryCategory: primaryCategory?.catid,
		}),
);

function getBestVenue({
	listing,
	host,
	location,
	hostname,
}: EventType): TermType | undefined {
	if (listing) {
		return {
			title: listing.title,
			url: listing.url,
		};
	}

	if (host) {
		return {
			title: host.title,
			url: host.url,
		};
	}

	if (location) {
		return {
			title: location,
		};
	}

	if (hostname) {
		return {
			title: hostname,
		};
	}

	return undefined;
}

function getTicketsProps({
	linkUrl,
	ticketmaster,
}: EventType): SVSharedCollectionTypeBase['tickets'] | undefined {
	if (!linkUrl || !ticketmaster) {
		return undefined;
	}

	return {
		url: linkUrl,
		upgrades: {
			url: 'https://www.simpleviewinc.com/',
		},
	};
}

export const { createArgs: createEventArgs } = componentArgFactory(
	LEOSlideVariants,
)<EventType>(
	(props) => {
		const {
			recid,
			title,
			url,
			media = [],
			nextDate,
			categories,
		} = props;

		const common = {
			id: String(recid),
			title,
			link: url ? { url } : undefined,
			assets: media.map((item) =>
				createImageFromLeoMedia(item, generateSourcesParams),
			),
		};

		return {
			event: {
				...common,
				nextDate,
				venue: getBestVenue(props),
				category: categories?.[0] && {
					id: categories[0].catid,
					title: categories[0].catname || '',
				},
				tickets: getTicketsProps(props),
			},
			attraction: {
				...common,
			},
			restaurant: {
				...common,
			},
			tour: {
				...common,
			},
			lodging: {
				...common,
			},
			offer: {
				...common,
			},
		};
	},
	() => 'event',
);

export const { createArgs: createOfferArgs } = componentArgFactory(
	LEOSlideVariants,
)<OfferType>(
	(props) => {
		const { recid, title, url, listings, redeemstart, redeemend } =
			props;

		const common = {
			id: String(recid),
			title,
			link: url ? { url } : undefined,
			assets: [
				createImageFromLeoMedia(props, generateSourcesParams),
			],
		};

		return {
			attraction: {
				...common,
			},
			restaurant: {
				...common,
			},
			tour: {
				...common,
			},
			offer: {
				...common,
				listing: listings?.[0] && {
					id: listings[0].recid,
					title: listings[0].title,
					url: listings[0].url,
				},
				startDate: redeemstart,
				endDate: redeemend,
			},
			event: {
				...common,
			},
			lodging: {
				...common,
			},
		};
	},
	() => 'offer',
);

export const Attraction = Template.bind({});
Attraction.args = {
	...createListingArgs(listingData[0]),
	hasTripBuilder: true,
	width: 850,
};

export const Lodging = Template.bind({});
Lodging.args = {
	...{ ...createListingArgs(listingData[3]), booking: undefined },
	hasTripBuilder: true,
	width: 850,
};

export const BookDirect = Template.bind({});
BookDirect.args = {
	...createListingArgs(listingData[4]),
	hasTripBuilder: true,
	width: 850,
};

export const Restaurant = Template.bind({});
Restaurant.args = {
	...createListingArgs(listingData[2]),
	hasTripBuilder: true,
	width: 850,
};

export const Event = Template.bind({});
Event.args = {
	...createEventArgs(eventData[0]),
	hasTripBuilder: true,
	width: 850,
};

export const Tour = Template.bind({});
Tour.args = {
	...createListingArgs(listingData[1]),
	hasTripBuilder: true,
	width: 850,
};

export const Offer = Template.bind({});
Offer.args = {
	...createOfferArgs(offerData[0]),
	hasTripBuilder: true,
	width: 850,
};

// export const Viator = Template.bind({});
// Viator.args = {
// 	data: {
// 		...testData.tour,
// 	},
// 	hasTripBuilder: true,
// 	listingsCategoryMap: listingsCategoryMapping,
// 	imageAspectRatio: [332, 225],
// };

const MapTemplate: StoryFn<LEOSlideStoryArgs> = (
	args: LEOSlideStoryArgs,
) => {
	const {
		width,
		// eslint-disable-next-line @typescript-eslint/no-unused-vars
		...restArgs
	} = {
		...args,
	};
	const [slideId, setSlideId] = useState<
		SVSharedCollectionTypeBase['id'] | undefined
	>('');

	return (
		<div style={{ maxWidth: `${width}px` }}>
			<LEOSlide
				{...{ ...restArgs, onViewOnMapClick: setSlideId }}
			/>
			{slideId && <p>Map Slide ID: {slideId}</p>}
		</div>
	);
};

export const Map = MapTemplate.bind({});
Map.args = {
	...createListingArgs(listingData[0]),
	hasTripBuilder: true,
	width: 850,
};
