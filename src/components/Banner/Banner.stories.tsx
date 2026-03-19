import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import Banner, { BannerProps } from './Banner';
import lodgingCollectionTestData from '../../utils/test-data/collections/LodgingCollectionTestData';
import eventCollectionTestData from '../../utils/test-data/collections/EventCollectionTestData';
import trailCollectionTestData from '../../utils/test-data/collections/TrailCollectionTestData';
import blogCollectionTestData from '../../utils/test-data/collections/BlogCollectionTestData';
import { mediaGalleryAlbumCollectionTestData } from '../../utils/test-data/collections/MediaGalleryCollectionTestData';
import { CollectionsType } from '../../types/collections/CollectionsType';
import {
	generateSources,
	GenerateSourcesProps,
} from '../../hooks/useCloudinaryAsset/useCloudinaryAsset';
import { ImageType } from '../../types/shared';

export default {
	title: 'Widgets/Banner',
	component: Banner,
	excludeStories: ['transformCollectionsToBanner'],
} as Meta<typeof Banner>;

const Template: StoryFn<typeof Banner> = (args: BannerProps) => {
	return (
		<div style={{ marginTop: '1rem' }}>
			<Banner {...args} />
		</div>
	);
};

// eslint-disable-next-line storybook/prefer-pascal-case
export const transformCollectionsToBanner = (
	data: CollectionsType,
	defaultSize?: { width: number; aspect: number },
	sizes?: Array<{
		minScreenWidth: string;
		width: number;
		aspect: number;
	}>,
): Omit<BannerProps, 'buttonText'> => {
	let asset = '';
	let altText = '';
	let assetFormat: 'jpg' | 'avif' | 'webp' | 'png' | 'gif' = 'jpg';

	if ('asset' in data && data.asset) {
		if (
			'resource_raw' in data.asset &&
			data.asset.resource_raw?.url
		) {
			asset = data.asset.resource_raw.url;
		} else if (
			'resource' in data.asset &&
			data.asset.resource?.raw?.public_id
		) {
			asset = data.asset.resource.raw.public_id;
			// Extract format from resource.raw if available (e.g., OfferCollectionType)
			if (
				'format' in data.asset.resource.raw &&
				typeof data.asset.resource.raw.format === 'string'
			) {
				assetFormat = data.asset.resource.raw
					.format as typeof assetFormat;
			}
		}

		if ('alt_text' in data.asset && data.asset.alt_text) {
			altText = data.asset.alt_text;
		} else if ('title' in data.asset && data.asset.title) {
			altText = data.asset.title;
		}
	}

	// Generate image sources
	const generateSourcesArgs: GenerateSourcesProps = {
		asset,
		defaultSize: defaultSize ?? {
			width: 600,
			aspect: 342 / 228,
		},
		sizes: sizes ?? [
			{
				minScreenWidth: '1000px',
				width: 600,
				aspect: 6 / 4,
			},
			{
				minScreenWidth: '600px',
				width: 325,
				aspect: 1 / 1,
			},
		],
		defaultFormat: assetFormat,
	};

	const { defaultSource, sources } = generateSources(
		generateSourcesArgs,
	);

	const image: ImageType = {
		id:
			('asset' in data &&
				data.asset &&
				'_id' in data.asset &&
				data.asset._id) ||
			'',
		altText,
		defaultSource,
		sources,
	};

	// Determine display date based on collection type
	let displayDate: string | undefined;
	if ('nextDate' in data && data.nextDate) {
		displayDate = data.nextDate;
	} else if ('startDate' in data && data.startDate) {
		displayDate = data.startDate;
	} else if ('endDate' in data && data.endDate) {
		displayDate = data.endDate;
	}

	// Handle link - only include if url exists
	const link = data.link?.url
		? {
				url: data.link.url,
				...('target' in data.link && data.link.target
					? {
							target: data.link.target as
								| '_self'
								| '_blank'
								| '_parent'
								| '_top',
					  }
					: {}),
		  }
		: { url: '' };

	return {
		title: data.title,
		image,
		link,
		description:
			'description' in data ? data.description : undefined,
		displayDate,
	};
};

export const Default = Template.bind({});
Default.parameters = {
	layout: 'fullscreen',
};
Default.args = {
	...transformCollectionsToBanner(lodgingCollectionTestData[0]),
	buttonText: 'CTA Button',
};

export const Event = Template.bind({});
Event.parameters = {
	layout: 'fullscreen',
};
Event.args = {
	...transformCollectionsToBanner(eventCollectionTestData[0]),
	buttonText: 'CTA Button',
};

export const Trail = Template.bind({});
Trail.parameters = {
	layout: 'fullscreen',
};
Trail.args = {
	...transformCollectionsToBanner(trailCollectionTestData[0]),
	buttonText: trailCollectionTestData[0].link_caption || 'CTA Button',
};

export const Media = Template.bind({});
Media.parameters = {
	layout: 'fullscreen',
};
Media.args = {
	...transformCollectionsToBanner(
		mediaGalleryAlbumCollectionTestData[0],
	),
	buttonText: 'CTA Button',
};

export const Blog = Template.bind({});
Blog.parameters = {
	layout: 'fullscreen',
};
Blog.args = {
	...transformCollectionsToBanner(blogCollectionTestData[0]),
	buttonText: 'CTA Button',
};
