import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import { LinkAsset } from '../Link';
import SlideMedia, { SlideMediaProps } from './SlideMedia';

const asset = {
	sources: [
		{
			imageUrl:
				'https://kylejorve.com/images/gallery/pendrakes-chamber/final/kyle-jorve_pendrakes-chamber-1920.jpg',
		},
	],
	defaultSource: {
		imageUrl:
			'https://kylejorve.com/images/gallery/pendrakes-chamber/final/kyle-jorve_pendrakes-chamber-640.jpg',
	},
	credits: 'Kyle Jorve',
	videoAltText: 'This is the video atlText',
	videoSource: 'https://www.youtube.com/watch?v=UYvYYGDJ8Ko',
};
const ariaLabel = 'This is an aria-label';
const link: LinkAsset = {
	url: 'https://kylejorve.com',
};

export default {
	title: 'Components/UI/Patterns/SlideMedia',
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
	ariaLabel,
};

export const WithTripBuilder = Template.bind({});
WithTripBuilder.args = {
	asset,
	link,
	hasTripBuilder: true,
	ariaLabel,
};

export const Video = Template.bind({});
Video.args = {
	asset,
	type: 'video',
	link,
	ariaLabel,
};
