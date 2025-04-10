import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import FooterHighlights, {
	type FooterHighlightsProps,
} from './FooterHighlights';
import { ImageType } from '../Image';
import Icon from '../Icon';

const asset: ImageType = {
	id: 'image-id',
	altText: 'dummy text',
	sources: [
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '400px',
		},
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_600,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '600px',
		},
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_938,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '900px',
		},
	],
	defaultSource: {
		imageUrl:
			'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_938,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
	},
};

const icon: React.FunctionComponentElement<typeof Icon> = (
	<Icon
		name='cactus'
		appearance='solid'
		widthType='inherit'
		iconSize='custom'
		style={{ fontSize: '63px', color: 'white' }}
	/>
);

const slide = {
	title: 'Call to Action Title',
	description:
		'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
	image: asset,
	link: {
		url: 'https://simpleviewinc.com',
	},
	icon,
};

export default {
	title: 'Widgets/Footer Highlights',
	component: FooterHighlights,
} as Meta<typeof FooterHighlights>;

const Template: StoryFn<typeof FooterHighlights> = (
	args: FooterHighlightsProps,
) => {
	return <FooterHighlights {...args} />;
};

export const OneSlide = Template.bind({});
OneSlide.args = {
	slides: [slide],
};

export const TwoSlides = Template.bind({});
TwoSlides.args = {
	slides: [
		slide,
		{
			...slide,
			title: 'Second Call to Action',
			image: { ...slide.image, id: 'second-image' },
		},
	],
};

export const ThreeSlides = Template.bind({});
ThreeSlides.args = {
	slides: [
		slide,
		{
			...slide,
			title: 'Second Call to Action',
			image: { ...slide.image, id: 'second-image' },
		},
		{
			...slide,
			title: 'Third Call to Action',
			image: { ...slide.image, id: 'third-image' },
		},
	],
};

export const FourSlides = Template.bind({});
FourSlides.args = {
	slides: [
		{
			...slide,
			title: 'Max of 3 Slides',
			description: 'Only the first 3 slides will be displayed',
		},
		{
			...slide,
			title: 'Second Call to Action',
			image: { ...slide.image, id: 'second-image' },
		},
		{
			...slide,
			title: 'Third Call to Action',
			image: { ...slide.image, id: 'third-image' },
		},
		{
			...slide,
			title: 'Fourth Call to Action',
			image: { ...slide.image, id: 'fourth-image' },
		},
	],
};
