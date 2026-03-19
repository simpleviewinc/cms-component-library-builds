import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import { faChevronRight } from '@fortawesome/pro-solid-svg-icons';
import HighlightCard, {
	type HighlightCardProps,
} from './HighlightCard';
import {
	generateSources,
	GenerateSourcesProps,
} from '../../hooks/useCloudinaryAsset/useCloudinaryAsset';
import { ImageType } from '../../types/shared';
import lodgingCollectionTestData from '../../utils/test-data/collections/LodgingCollectionTestData';
import eventCollectionTestData from '../../utils/test-data/collections/EventCollectionTestData';
import offerCollectionTestData from '../../utils/test-data/collections/OfferCollectionTestData';
import attractionCollectionTestData from '../../utils/test-data/collections/AttractionCollectionTestData';
import blogCollectionTestData from '../../utils/test-data/collections/BlogCollectionTestData';
import bookDirectCollectionTestData from '../../utils/test-data/collections/BookDirectCollectionTestData';
import { mediaGalleryAlbumCollectionTestData } from '../../utils/test-data/collections/MediaGalleryCollectionTestData';
import navCollectionTestData from '../../utils/test-data/collections/NavigationCollectionTestData';
import trailCollectionTestData from '../../utils/test-data/collections/TrailCollectionTestData';
import { CollectionsType } from '../../types/collections/CollectionsType';
import { images } from '../../utils/test-data/Widgets/image';

export default {
	title: 'Widgets/Highlight Card',
	component: HighlightCard,
	excludeStories: ['mapSlideData'],
} as Meta<typeof HighlightCard>;

const Template: StoryFn<typeof HighlightCard> = (
	args: HighlightCardProps,
) => {
	return (
		<div
			style={{
				paddingBlockStart: '1rem',
				paddingBlockEnd: '3rem',
			}}
		>
			<HighlightCard {...args} />
		</div>
	);
};

export function mapSlideData(
	item: CollectionsType,
	aspectRatio: [number, number] = [170, 96],
): {
	title: string;
	description: string;
	date: string | undefined;
	image: ImageType;
	url?: string;
	slideId: string;
} {
	let displayDate: string | undefined;
	if ('nextDate' in item && item.nextDate) {
		displayDate = item.nextDate;
	} else if ('startDate' in item && item.startDate) {
		displayDate = item.startDate;
	} else if ('endDate' in item && item.endDate) {
		displayDate = item.endDate;
	}

	let assetSource = '';
	let assetFormat: 'jpg' | 'avif' | 'webp' | 'png' | 'gif' = 'jpg';
	let altText = '';
	let description = '';

	if (item && 'asset' in item) {
		if (
			item.asset &&
			'alt_text' in item.asset &&
			item.asset.alt_text
		) {
			altText = item.asset.alt_text;
		} else if (
			item.asset &&
			'title' in item.asset &&
			item.asset.title
		) {
			altText = item.asset.title;
		}
		if (
			item.asset &&
			'resource_raw' in item.asset &&
			item.asset.resource_raw?.url
		) {
			assetSource = item.asset?.resource_raw.url;
		} else if (
			item.asset &&
			'resource' in item.asset &&
			item.asset.resource?.raw?.public_id
		) {
			assetSource = item.asset?.resource.raw.public_id;
			assetFormat = item.asset.resource.raw.format ?? 'jpg';
		}
	} else {
		assetSource = '';
	}

	if ('description' in item && item.description) {
		description = item.description;
	}

	let slideId = '';
	// @ts-expect-error Not all collection types have _id
	if (item._id) {
		// @ts-expect-error Not all collection types have _id
		slideId = item._id;
		// @ts-expect-error Not all collection types have recid
	} else if (item.recid) {
		// @ts-expect-error Not all collection types have recid
		slideId = item.recid;
	} else {
		slideId = `${item.title}-${item.link?.url || description}`;
	}

	// Generate image sources
	const aspect = aspectRatio[0] / aspectRatio[1];
	const generateSourcesArgs: GenerateSourcesProps = {
		asset: assetSource,
		defaultSize: {
			width: 600,
			aspect,
		},
		sizes: [
			{
				minScreenWidth: '1000px',
				width: 1400,
				aspect,
			},
			{
				minScreenWidth: '600px',
				width: 1000,
				aspect,
			},
		],
		defaultFormat: assetFormat,
	};

	const { defaultSource, sources } = generateSources(
		generateSourcesArgs,
	);

	const image: ImageType = {
		id: slideId,
		altText,
		defaultSource,
		sources,
	};

	return {
		title: item.title || '',
		description,
		date: displayDate,
		image,
		url: item.link?.url,
		slideId,
	};
}

export const Default = Template.bind({});
Default.args = {
	heading: 2,
	slideHeading: 3,
	fullwidth: false,
	headingTitle: 'Four Slides',
	headingButtonText: 'View All',
	headingLink: {
		to: {
			url: 'https://www.simpleviewinc.com',
			target: '_blank',
		},
	},
	headingLinkEndIcon: {
		def: faChevronRight,
		iconSize: 'sm',
	},
	defaultButtonText: 'Read More',
	dataArray: [
		{
			...mapSlideData(attractionCollectionTestData[0]),
			buttonText: 'Custom Text',
			heading: 6,
		},
		{
			...mapSlideData(blogCollectionTestData[0]),
		},
		{
			...mapSlideData(bookDirectCollectionTestData[0]),
		},
		{
			...mapSlideData(eventCollectionTestData[0]),
		},
	],
};
Default.parameters = {
	layout: 'fullscreen',
};

export const ThreeSlides = Template.bind({});
ThreeSlides.args = {
	heading: 2,
	slideHeading: 3,
	fullwidth: false,
	headingTitle: 'Three Slides',
	headingButtonText: 'View All',
	headingLink: {
		to: {
			url: 'https://www.simpleviewinc.com',
			target: '_blank',
		},
	},
	headingLinkEndIcon: {
		def: faChevronRight,
		iconSize: 'sm',
	},
	defaultButtonText: 'Read More',
	dataArray: [
		{
			...mapSlideData(lodgingCollectionTestData[0]),
		},
		{
			...mapSlideData(mediaGalleryAlbumCollectionTestData[0]),
		},
		{
			...mapSlideData({
				...navCollectionTestData[0],
				asset: images[3],
			}),
		},
	],
};
ThreeSlides.parameters = {
	layout: 'fullscreen',
};

export const TwoSlides = Template.bind({});
TwoSlides.args = {
	heading: 2,
	slideHeading: 3,
	fullwidth: false,
	headingTitle: 'Two Slides',
	headingButtonText: 'View All',
	headingLink: {
		to: {
			url: 'https://www.simpleviewinc.com',
			target: '_blank',
		},
	},
	headingLinkEndIcon: {
		def: faChevronRight,
		iconSize: 'sm',
	},
	defaultButtonText: 'Read More',
	dataArray: [
		{
			...mapSlideData(offerCollectionTestData[0]),
		},
		{
			...mapSlideData(trailCollectionTestData[0]),
		},
	],
};
TwoSlides.parameters = {
	layout: 'fullscreen',
};
