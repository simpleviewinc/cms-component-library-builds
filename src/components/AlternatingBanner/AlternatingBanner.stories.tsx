import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import AlternatingBanner, {
	AlternatingBannerProps,
} from './AlternatingBanner';
import lodgingCollectionTestData from '../../utils/test-data/collections/LodgingCollectionTestData';
import tourCollectionTestData from '../../utils/test-data/collections/TourCollectionTestData';
import eventCollectionTestData from '../../utils/test-data/collections/EventCollectionTestData';
import trailCollectionTestData from '../../utils/test-data/collections/TrailCollectionTestData';
import blogCollectionTestData from '../../utils/test-data/collections/BlogCollectionTestData';
import { mediaGalleryAlbumCollectionTestData } from '../../utils/test-data/collections/MediaGalleryCollectionTestData';
import { LinkProps } from '../Link';
import { transformCollectionsToBanner } from '../Banner/Banner.stories';

export default {
	title: 'Widgets/Alternating Banner',
	component: AlternatingBanner,
} as Meta<typeof AlternatingBanner>;

const headerLink: LinkProps = {
	to: {
		url: 'https://www.simpleviewinc.com',
		target: '_blank',
	},
};

const Template: StoryFn<typeof AlternatingBanner> = (
	args: AlternatingBannerProps,
) => {
	return (
		<div style={{ marginBlock: '2rem' }}>
			<AlternatingBanner {...args} />
		</div>
	);
};

export const Default = Template.bind({});
Default.parameters = {
	layout: 'fullscreen',
};
Default.args = {
	data: [
		{
			...transformCollectionsToBanner(
				lodgingCollectionTestData[0],
			),
			buttonText: 'CTA Lodging Button',
		},
		{
			...transformCollectionsToBanner(eventCollectionTestData[0]),
			buttonText: 'CTA Event Button',
		},
		{
			...transformCollectionsToBanner(trailCollectionTestData[0]),
			buttonText: 'CTA Trail Button',
		},
		{
			...transformCollectionsToBanner(
				mediaGalleryAlbumCollectionTestData[0],
			),
			buttonText: 'CTA Media Button',
		},
		{
			...transformCollectionsToBanner(blogCollectionTestData[0]),
			buttonText: 'CTA Blog Button',
		},
		{
			...transformCollectionsToBanner(tourCollectionTestData[0]),
		},
	],
	title: 'Alternating Banner',
	headerLink,
	headerHeading: 2,
};
