import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import ImageBoxGrid, { type ImageBoxGridProps } from './ImageBoxGrid';
import image from '../../utils/test-data/Widgets/image';

export default {
	title: 'Widgets/Image Box Grid',
	component: ImageBoxGrid,
} as Meta<typeof ImageBoxGrid>;

const Template: StoryFn<typeof ImageBoxGrid> = (args: ImageBoxGridProps) => {
	return <ImageBoxGrid {...args} />;
};

export const ThreeImages = Template.bind({});
ThreeImages.args = {
	images: [
		{
			image,
			caption: `Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should. Yeah, but John, if The Pirates of the Caribbean breaks down, the pirates don't eat the tourists. Life finds a way. They're using our own satellites against us. And the clock is ticking.`,
		},
		{
			image,
			hidePhotoCredit: true,
		},
		{
			image,
			hidePhotoCreditIcon: true,
			caption: `Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should. Yeah, but John, if The Pirates of the Caribbean breaks down, the pirates don't eat the tourists. Life finds a way. They're using our own satellites against us. And the clock is ticking.`,
		},
		{
			image,
			hidePhotoCreditIcon: true,
			caption: `Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should. Yeah, but John, if The Pirates of the Caribbean breaks down, the pirates don't eat the tourists. Life finds a way. They're using our own satellites against us. And the clock is ticking.`,
		},
	],
};

export const TwoImages = Template.bind({});
TwoImages.args = {
	images: [
		{
			image,
			caption: `Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should. Yeah, but John, if The Pirates of the Caribbean breaks down, the pirates don't eat the tourists. Life finds a way. They're using our own satellites against us. And the clock is ticking.`,
		},
		{
			image,
			hidePhotoCreditIcon: true,
			caption: `Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should. Yeah, but John, if The Pirates of the Caribbean breaks down, the pirates don't eat the tourists. Life finds a way. They're using our own satellites against us. And the clock is ticking.`,
		},
	],
};
