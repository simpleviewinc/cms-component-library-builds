import { Meta, StoryFn } from '@storybook/react-webpack5';
import React from 'react';
import Image, { ImageProps } from './Image';

export default {
	title: 'System Assets/Image',
	component: Image,
} as Meta<typeof Image>;

const Template: StoryFn<typeof Image> = (args: ImageProps) => {
	return <Image {...args} />;
};

export const SVImage = Template.bind({});
SVImage.args = {
	id: '138_3_10613',
	sources: [
		{
			url: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '1440px',
			type: 'avif',
		},
		{
			url: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '1440px',
			type: 'webp',
		},
		{
			url: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_799,q_65,w_1920,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '1440px',
			type: 'jpg',
		},
		{
			url: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '1024px',
			type: 'avif',
		},
		{
			url: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '1024px',
			type: 'webp',
		},
		{
			url: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_599,q_65,w_1400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '1024px',
			type: 'jpg',
		},
		{
			url: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '640px',
			type: 'avif',
		},
		{
			url: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '640px',
			type: 'webp',
		},
		{
			url: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_426,q_65,w_1024,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '640px',
			type: 'jpg',
		},
		{
			url: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			type: 'avif',
		},
		{
			url: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_webp,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			type: 'webp',
		},
	],
	defaultSource: {
		url: 'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_jpg,g_xy_center,h_996,q_65,w_640,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
		width: 640,
		height: 996,
	},
	altText: 'SC Pride',
	loading: 'eager',
};
