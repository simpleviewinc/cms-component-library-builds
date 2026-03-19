import { Meta, StoryFn } from '@storybook/react-webpack5';
import React from 'react';
import { LinkAsset } from '../Link';
import SlideMedia, { SlideMediaProps } from './SlideMedia';
import { Text } from '../Text';
import { MediaType } from '../../types/shared';

type SlideMediaStoryArgs = SlideMediaProps & {
	helpText?: string;
};

const imageAsset: MediaType = {
	id: '1',
	type: 'image',
	sources: [
		{
			url: 'https://images.unsplash.com/photo-1707343848723-bd87dea7b118?q=80&w=1920&auto=format&fit=crop',
		},
	],
	defaultSource: {
		url: 'https://images.unsplash.com/photo-1707343848723-bd87dea7b118?q=80&w=375&auto=format&fit=crop',
	},
	credit: 'NEOM',
};

const videoAsset: MediaType = {
	id: '2',
	type: 'video',
	altText: 'This is the video atlText',
	defaultSource: {
		url: 'https://www.youtube.com/watch?v=UYvYYGDJ8Ko',
	},
	coverImage: imageAsset,
};

const ariaLabel = 'This is an aria-label';
const link: LinkAsset = {
	url: 'https://simpleviewinc.com',
	target: '_blank',
};

export default {
	title: 'System Assets/Slide Media',
	component: SlideMedia,
} as Meta<SlideMediaStoryArgs>;

const Template: StoryFn<SlideMediaStoryArgs> = (
	args: SlideMediaStoryArgs,
) => {
	const { style, helpText, ...rest } = args;

	return (
		<div style={style}>
			{!!helpText?.trim().length && (
				<Text weight='bold'>{helpText}</Text>
			)}
			<SlideMedia {...rest} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	asset: imageAsset,
	link,
	'aria-label': ariaLabel,
	aspectRatio: [3, 2],
	hasTripBuilder: false,
	playButtonSize: 'large',
	favBtnPadding: 16,
	style: {
		maxWidth: '375px',
		overflow: 'hidden',
	},
};
Default.argTypes = {
	helpText: {
		table: {
			disable: true,
		},
	},
};

export const WithTripBuilder = Template.bind({});
WithTripBuilder.args = {
	asset: imageAsset,
	link,
	hasTripBuilder: true,
	'aria-label': ariaLabel,
	aspectRatio: [3, 2],
	playButtonSize: 'large',
	favBtnPadding: 16,
	favoritesData: {
		type: 'listing',
		id: 123,
	},
	style: {
		maxWidth: '375px',
		overflow: 'hidden',
	},
};
WithTripBuilder.argTypes = {
	helpText: {
		table: {
			disable: true,
		},
	},
};

export const Video = Template.bind({});
Video.args = {
	asset: videoAsset,
	link,
	'aria-label': ariaLabel,
	aspectRatio: [3, 2],
	playButtonSize: 'large',
	favBtnPadding: 16,
	style: {
		maxWidth: '375px',
		overflow: 'hidden',
	},
};
Video.argTypes = {
	helpText: {
		table: {
			disable: true,
		},
	},
};

export const WithMultipleAspectRatios = Template.bind({});
WithMultipleAspectRatios.args = {
	style: {
		overflow: 'hidden',
	},
	helpText: 'Resize the viewport to see different image ratios.',
	asset: {
		id: imageAsset.id,
		type: 'image',
		defaultSource: {
			url: 'https://res.cloudinary.com/simpleview/image/upload/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_jpg/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_jpg/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_jpg/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_jpg/q_65/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3?_a=DATAdtAAZAA0',
			width: 768,
			height: 512,
		},
		sources: [
			{
				url: 'https://res.cloudinary.com/simpleview/image/upload/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3?_a=DATAdtAAZAA0',
				type: 'avif',
				minScreenWidth: '1024px',
				width: 2160,
				height: 926,
			},
			{
				url: 'https://res.cloudinary.com/simpleview/image/upload/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_avif/q_65/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3?_a=DATAdtAAZAA0',
				type: 'avif',
				minScreenWidth: '768px',
				width: 1024,
				height: 576,
			},
			{
				url: 'https://res.cloudinary.com/simpleview/image/upload/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_avif/q_65/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3?_a=DATAdtAAZAA0',
				type: 'avif',
				width: 768,
				height: 512,
			},
			{
				url: 'https://res.cloudinary.com/simpleview/image/upload/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_webp/q_65/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3?_a=DATAdtAAZAA0',
				type: 'webp',
				minScreenWidth: '1024px',
				width: 2160,
				height: 926,
			},
			{
				url: 'https://res.cloudinary.com/simpleview/image/upload/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_webp/q_65/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3?_a=DATAdtAAZAA0',
				type: 'webp',
				minScreenWidth: '768px',
				width: 1024,
				height: 576,
			},
			{
				url: 'https://res.cloudinary.com/simpleview/image/upload/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_webp/q_65/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3?_a=DATAdtAAZAA0',
				type: 'webp',
				width: 768,
				height: 512,
			},
			{
				url: 'https://res.cloudinary.com/simpleview/image/upload/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_jpg/q_65/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3?_a=DATAdtAAZAA0',
				type: 'jpg',
				minScreenWidth: '1024px',
				width: 2160,
				height: 926,
			},
			{
				url: 'https://res.cloudinary.com/simpleview/image/upload/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_jpg/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_jpg/q_65/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3?_a=DATAdtAAZAA0',
				type: 'jpg',
				minScreenWidth: '768px',
				width: 1024,
				height: 576,
			},
			{
				url: 'https://res.cloudinary.com/simpleview/image/upload/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_avif/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_webp/q_65/c_fill,g_xy_center,h_926,w_2160,x_1100,y_600/f_jpg/q_65/c_fill,g_xy_center,h_576,w_1024,x_1100,y_600/f_jpg/q_65/c_fill,g_xy_center,h_512,w_768,x_1100,y_600/f_jpg/q_65/v1/crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3?_a=DATAdtAAZAA0',
				type: 'jpg',
				width: 768,
				height: 512,
			},
		],
	},
};
WithMultipleAspectRatios.argTypes = {
	helpText: {
		table: {
			disable: true,
		},
	},
};
