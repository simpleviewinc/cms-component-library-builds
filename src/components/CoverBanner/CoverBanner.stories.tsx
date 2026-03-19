import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import CoverBanner, { CoverBannerProps } from './CoverBanner';
import lodgingCollectionTestData from '../../utils/test-data/collections/LodgingCollectionTestData';
import eventCollectionTestData from '../../utils/test-data/collections/EventCollectionTestData';
import trailCollectionTestData from '../../utils/test-data/collections/TrailCollectionTestData';
import blogCollectionTestData from '../../utils/test-data/collections/BlogCollectionTestData';
import { mediaGalleryAlbumCollectionTestData } from '../../utils/test-data/collections/MediaGalleryCollectionTestData';
import { transformCollectionsToBanner } from '../Banner/Banner.stories';

const coverBannerDefaultSize = {
	width: 600,
	aspect: 342 / 550,
};

const coverBannerSizes = [
	{
		minScreenWidth: '1000px',
		width: 1392,
		aspect: 1392 / 784,
	},
	{
		minScreenWidth: '600px',
		width: 1000,
		aspect: 754 / 425,
	},
];

export default {
	title: 'Widgets/Cover Banner',
	component: CoverBanner,
} as Meta<typeof CoverBanner>;

const Template: StoryFn<typeof CoverBanner> = (
	args: CoverBannerProps,
) => {
	return (
		<div style={{ marginTop: '1rem' }}>
			<CoverBanner {...args} />
		</div>
	);
};

export const Default = Template.bind({});
Default.parameters = {
	layout: 'fullscreen',
};
Default.args = {
	...transformCollectionsToBanner(
		lodgingCollectionTestData[0],
		coverBannerDefaultSize,
		coverBannerSizes,
	),
	buttonText: 'CTA Button',
};

export const Event = Template.bind({});
Event.parameters = {
	layout: 'fullscreen',
};
Event.args = {
	...transformCollectionsToBanner(
		eventCollectionTestData[0],
		coverBannerDefaultSize,
		coverBannerSizes,
	),
	buttonText: 'CTA Button',
};

export const Trail = Template.bind({});
Trail.parameters = {
	layout: 'fullscreen',
};
Trail.args = {
	...transformCollectionsToBanner(
		trailCollectionTestData[0],
		coverBannerDefaultSize,
		coverBannerSizes,
	),
	buttonText: 'CTA Button',
};

export const Media = Template.bind({});
Media.parameters = {
	layout: 'fullscreen',
};
Media.args = {
	...transformCollectionsToBanner(
		mediaGalleryAlbumCollectionTestData[0],
		coverBannerDefaultSize,
		coverBannerSizes,
	),
	buttonText: 'CTA Button',
};

export const Blog = Template.bind({});
Blog.parameters = {
	layout: 'fullscreen',
};
Blog.args = {
	...transformCollectionsToBanner(
		blogCollectionTestData[0],
		coverBannerDefaultSize,
		coverBannerSizes,
	),
	buttonText: 'CTA Button',
};
