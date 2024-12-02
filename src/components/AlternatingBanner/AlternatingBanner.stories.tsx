import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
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

export default {
	title: 'Widgets/Alternating Banner',
	component: AlternatingBanner,
} as Meta<typeof AlternatingBanner>;

const link: LinkProps = {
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
			data: lodgingCollectionTestData[0],
			buttonText: 'CTA Lodging Button',
		},
		{
			data: eventCollectionTestData[0],
			buttonText: 'CTA Event Button',
		},
		{
			data: trailCollectionTestData[0],
			buttonText: 'CTA Trail Button',
		},
		{
			data: mediaGalleryAlbumCollectionTestData[0],
			buttonText: 'CTA Media Button',
		},
		{
			data: blogCollectionTestData[0],
			buttonText: 'CTA Blog Button',
		},
		{
			data: tourCollectionTestData[0],
		},
	],
	title: 'Alternating Banner',
	link,
	heading: 2,
};
