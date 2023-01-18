import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import SVImage, { ImageProps } from './Image';

export default {
	title: 'Image',
	component: SVImage,
} as ComponentMeta<typeof SVImage>;

const Template: ComponentStory<typeof SVImage> = (args: ImageProps) => {
	return <SVImage {...args} />;
};

export const TestImageWithSrc = Template.bind({});
TestImageWithSrc.args = {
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
			imageFormat: 'jpeg',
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
			imageFormat: 'jpeg',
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
			imageFormat: 'jpeg',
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
	altText: 'SC Pride',
	loading: 'eager',
};
