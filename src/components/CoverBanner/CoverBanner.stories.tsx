import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import CoverBanner, { CoverBannerProps } from './CoverBanner';
import lodgingCollectionTestData from '../../utils/test-data/collections/LodgingCollectionTestData';
import eventCollectionTestData from '../../utils/test-data/collections/EventCollectionTestData';
import trailCollectionTestData from '../../utils/test-data/collections/TrailCollectionTestData';
import blogCollectionTestData from '../../utils/test-data/collections/BlogCollectionTestData';
import { mediaGalleryAlbumCollectionTestData } from '../../utils/test-data/collections/MediaGalleryCollectionTestData';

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
	data: lodgingCollectionTestData[0],
	buttonText: 'CTA Button',
};

export const Event = Template.bind({});
Event.parameters = {
	layout: 'fullscreen',
};
Event.args = {
	data: eventCollectionTestData[0],
	buttonText: 'CTA Button',
};

export const Trail = Template.bind({});
Trail.parameters = {
	layout: 'fullscreen',
};
Trail.args = {
	data: trailCollectionTestData[0],
	buttonText: 'CTA Button',
};

export const Media = Template.bind({});
Media.parameters = {
	layout: 'fullscreen',
};
Media.args = {
	data: mediaGalleryAlbumCollectionTestData[0],
	buttonText: 'CTA Button',
};

export const Blog = Template.bind({});
Blog.parameters = {
	layout: 'fullscreen',
};
Blog.args = {
	data: blogCollectionTestData[0],
	buttonText: 'CTA Button',
};
