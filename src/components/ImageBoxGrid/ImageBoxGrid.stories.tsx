import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import ImageBoxGrid, { type ImageBoxGridProps } from './ImageBoxGrid';
import {
	image,
	image1,
	image2,
	image3,
} from '../../utils/test-data/Widgets/image';

export default {
	title: 'Widgets/Image Box Grid',
	component: ImageBoxGrid,
} as Meta<typeof ImageBoxGrid>;

const Template: StoryFn<typeof ImageBoxGrid> = (
	args: ImageBoxGridProps,
) => {
	return <ImageBoxGrid {...args} />;
};

export const ThreeImages = Template.bind({});
ThreeImages.args = {
	images: [
		{
			image: image1,
			caption: `Lorem ipsum dolor sit amet, consectetur adipisicing elit. Doloribus iure ad eius nam voluptate ut tempora eveniet ipsam quo repellendus ducimus accusamus, deserunt ab similique itaque modi impedit minus labore.`,
		},
		{
			image: image2,
			hidePhotoCredit: true,
		},
		{
			image: image3,
			hidePhotoCreditIcon: true,
			caption: `Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ea veritatis totam repellat, distinctio non consectetur corrupti! Iste eligendi vitae at, fugiat amet dignissimos sunt excepturi!`,
		},
		{
			image,
			hidePhotoCreditIcon: true,
			caption: `Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should. Yeah, but John, if The Pirates of the Caribbean breaks down, the pirates don't eat the tourists. Life finds a way. They're using our own satellites against us. And the clock is ticking.`,
		},
	],
	preferredAspect: 'landscape',
};

export const TwoImages = Template.bind({});
TwoImages.args = {
	images: [
		{
			image,
			caption: `Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should. Yeah, but John, if The Pirates of the Caribbean breaks down, the pirates don't eat the tourists. Life finds a way. They're using our own satellites against us. And the clock is ticking.`,
		},
		{
			image: image3,
			hidePhotoCreditIcon: true,
			caption: `Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minima, quos fuga earum quas blanditiis nobis quibusdam maiores consectetur dolores numquam.`,
		},
	],
	preferredAspect: 'landscape',
};
