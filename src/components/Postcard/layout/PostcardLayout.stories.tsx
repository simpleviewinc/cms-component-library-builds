import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import PostcardLayout, {
	type PostcardLayoutProps,
} from './PostcardLayout';
import { slide, event } from '../../../utils/test-data';
import { GenerateSourcesProps } from '../../../hooks';
import DateComponent from '../../Date';
import Sticker from '../../Sticker';

const cloudinaryUrl =
	'https://assets.simpleviewinc.com/simpleview/image/upload/c_limit,h_250,q_75,w_300/v1/clients/base/2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6.jpg';
slide.asset.thumbnail = cloudinaryUrl;
event.asset.thumbnail = cloudinaryUrl;

const assetFormat: Omit<GenerateSourcesProps, 'asset'> = {
	defaultSize: {
		width: 120,
		aspect: 100 / 125,
	},
	sizes: [
		{
			minScreenWidth: '1000px',
			width: 400,
			aspect: 375 / 250,
		},
		{
			minScreenWidth: '600px',
			width: 250,
			aspect: 225 / 225,
		},
	],
	defaultFormat: 'jpg',
	formats: ['avif', 'webp', 'jpg'],
	gravity: { x: 1100, y: 600 },
};

// const loremText =
// 'Lorem ipsum odor amet, consectetuer adipiscing elit. Nascetur hac suspendisse senectus vehicula facilisis fringilla. Condimentum elit magna parturient lectus nam volutpat vivamus';

const loremText =
	'Lorem ipsum odor amet, consectetuer adipiscing elit. nam volutpat vivamus';

export default {
	title: 'Widgets/Postcard Layout',
	component: PostcardLayout,
} as Meta<typeof PostcardLayout>;

const Template: StoryFn<typeof PostcardLayout> = (
	args: PostcardLayoutProps,
) => {
	return (
		<div
			style={{
				containerType: 'inline-size',
				marginBlockStart: '20px',
			}}
		>
			<PostcardLayout {...args} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	heading: 3,
	data: slide,
	assetFormat,
	slideType: 'event',
	showPhotoCredit: true,
	hasTripBuilder: true,
	imageAspectRatio: [100, 125],
	children: <div>{loremText}</div>,
};

export const LeftContent = Template.bind({});
LeftContent.args = {
	heading: 3,
	data: event,
	assetFormat,
	slideType: 'event',
	showPhotoCredit: true,
	hasTripBuilder: true,
	imageAspectRatio: [100, 125],
	children: <div>{loremText}</div>,
	contentLeft: event.nextDate && (
		<DateComponent
			variant='stickerVertical'
			sizeVariant='lg'
			date={event.nextDate}
		/>
	),
};

export const PictureContent = Template.bind({});
PictureContent.args = {
	heading: 3,
	data: slide,
	assetFormat,
	slideType: 'event',
	showPhotoCredit: true,
	hasTripBuilder: true,
	imageAspectRatio: [100, 125],
	stickerOverlay: (
		<Sticker
			style={{
				margin: '30px',
			}}
			size='large'
			startIcon={{ name: 'tag' }}
			endIcon={{ name: 'angle-right' }}
			title='Pic Content'
		/>
	),
	children: <div>{loremText}</div>,
};

export const Subtitle = Template.bind({});
Subtitle.args = {
	heading: 3,
	data: slide,
	assetFormat,
	slideType: 'event',
	showPhotoCredit: true,
	hasTripBuilder: true,
	imageAspectRatio: [100, 125],
	children: <div>{loremText}</div>,
	subtitle: <div>Lorem subtitle</div>,
};
