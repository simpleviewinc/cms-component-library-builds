import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import { LinkAsset } from '../Link';
import SlideMedia, { SlideMediaProps } from './SlideMedia';

const asset = {
	id: '1',
	sources: [
		{
			imageUrl:
				'https://images.unsplash.com/photo-1707343848723-bd87dea7b118?q=80&w=1920&auto=format&fit=crop',
		},
	],
	defaultSource: {
		imageUrl:
			'https://images.unsplash.com/photo-1707343848723-bd87dea7b118?q=80&w=375&auto=format&fit=crop',
	},
	credits: 'NEOM',
	videoAltText: 'This is the video atlText',
	videoSource: 'https://www.youtube.com/watch?v=UYvYYGDJ8Ko',
};
const ariaLabel = 'This is an aria-label';
const link: LinkAsset = {
	url: 'https://simpleviewinc.com',
	target: '_blank',
};

export default {
	title: 'System Assets/Slide Media',
	component: SlideMedia,
} as Meta<typeof SlideMedia>;

const Template: StoryFn<typeof SlideMedia> = (
	args: SlideMediaProps,
) => {
	return (
		<div style={{ maxWidth: '375px', overflow: 'hidden' }}>
			<SlideMedia {...args} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	asset,
	link,
	'aria-label': ariaLabel,
	aspectRatio: [3, 2],
	type: 'image',
	hasTripBuilder: false,
	playButtonSize: 'large',
	favBtnPadding: 16,
};

export const WithTripBuilder = Template.bind({});
WithTripBuilder.args = {
	asset,
	link,
	hasTripBuilder: true,
	'aria-label': ariaLabel,
	aspectRatio: [3, 2],
	type: 'image',
	playButtonSize: 'large',
	favBtnPadding: 16,
	favoritesData: {
		type: 'listing',
		id: 123,
	},
};

export const Video = Template.bind({});
Video.args = {
	asset,
	type: 'video',
	link,
	'aria-label': ariaLabel,
	aspectRatio: [3, 2],
	playButtonSize: 'large',
	favBtnPadding: 16,
};
