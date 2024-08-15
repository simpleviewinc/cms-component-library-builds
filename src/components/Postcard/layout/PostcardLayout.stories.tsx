import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import PostcardLayout, {
	type PostcardLayoutProps,
} from './PostcardLayout';
import { slide } from '../../../utils/test-data';
import { GenerateSourcesProps } from '../../../hooks';
import Image, { ImageProps } from '../../Image';

const cloudinaryUrl =
	'https://assets.simpleviewinc.com/simpleview/image/upload/c_limit,h_250,q_75,w_300/v1/clients/base/2024_Simpleview_MKE_086__99ada467-2f7d-4424-bee0-5ec080a7e9b6.jpg';

const assetFormat: Omit<GenerateSourcesProps, 'asset'> = {
	defaultSize: {
		width: 120,
		aspect: 100 / 125,
	},
	sizes: [
		{
			minScreenWidth: '1024px',
			width: 400,
			aspect: 375 / 250,
		},
		{
			minScreenWidth: '600px',
			width: 640,
			aspect: 225 / 225,
		},
	],
	defaultFormat: 'jpg',
	formats: ['avif', 'webp', 'jpg'],
	gravity: { x: 1100, y: 600 },
};

export default {
	title: 'Widgets/Postcard/Layout',
	component: PostcardLayout,
} as Meta<typeof PostcardLayout>;

const Template: StoryFn<typeof PostcardLayout> = (
	args: PostcardLayoutProps,
) => {
	return (
		<div style={{ containerType: 'inline-size' }}>
			<PostcardLayout {...args} />
		</div>
	);
};

slide.asset.thumbnail = cloudinaryUrl;

export const Default = Template.bind({});
Default.args = {
	heading: 3,
	data: slide,
	assetFormat,
	showPhotoCredit: true,
	hasTripBuilder: true,
	children: (
		<div>
			Lorem ipsum odor amet, consectetuer adipiscing elit.
			Nascetur hac suspendisse senectus vehicula facilisis
			fringilla. Condimentum elit magna parturient lectus nam
			volutpat vivamus
		</div>
	),
	contentLeft: (
		<div
			style={{
				backgroundColor: 'purple',
				width: '100%',
				height: '100%',
				color: 'white',
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
			}}
		>
			Mar 1
		</div>
	),
	subtitle: <div>Some subtitle</div>,
};

const PictureTemplate: StoryFn<typeof Image> = (args: ImageProps) => {
	return (
		<div style={{ containerType: 'inline-size' }}>
			<Image {...args} />
		</div>
	);
};

export const Picture = PictureTemplate.bind({});
Picture.args = {
	sources: [
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '1440px',
			imageFormat: 'avif',
		},
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '1440px',
			imageFormat: 'webp',
		},
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '1440px',
			imageFormat: 'jpg',
		},
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '1024px',
			imageFormat: 'avif',
		},
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '1024px',
			imageFormat: 'webp',
		},
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '1024px',
			imageFormat: 'jpg',
		},
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '640px',
			imageFormat: 'avif',
		},
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '640px',
			imageFormat: 'webp',
		},
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '640px',
			imageFormat: 'jpg',
		},
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			imageFormat: 'avif',
		},
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			imageFormat: 'webp',
		},
	],
	defaultSource: {
		imageUrl:
			'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
		width: 640,
		height: 996,
	},
	altText: 'Some alt text',
	className: 'test-class',
	loading: 'eager',
	dimensions: 'unset',
	id: 'test-id',
	credit: 'Some credit',
};
