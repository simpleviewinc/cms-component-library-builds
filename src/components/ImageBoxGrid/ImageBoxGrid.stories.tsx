import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import ImageBoxGrid, { type ImageBoxGridProps } from './ImageBoxGrid';
import { images } from '../../utils/test-data/Widgets/image';
import transformWidgetImageToMediaType from '../../stories/utils/transformWidgetImageToMediaType';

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
			image: transformWidgetImageToMediaType(images[1], [16, 9]),
			caption: `Lorem ipsum dolor sit amet, consectetur adipisicing elit. Doloribus iure ad eius nam voluptate ut tempora eveniet ipsam quo repellendus ducimus accusamus, deserunt ab similique itaque modi impedit minus labore.`,
		},
		{
			image: transformWidgetImageToMediaType(images[2], [6, 4]),
			hidePhotoCredit: true,
		},
		{
			image: transformWidgetImageToMediaType(images[3], [6, 4]),
			hidePhotoCreditIcon: true,
			caption: `Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ea veritatis totam repellat, distinctio non consectetur corrupti! Iste eligendi vitae at, fugiat amet dignissimos sunt excepturi!`,
		},
	],
};

export const TwoImages = Template.bind({});
TwoImages.args = {
	images: [
		{
			image: transformWidgetImageToMediaType(images[0], [6, 4]),
			caption: `Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should. Yeah, but John, if The Pirates of the Caribbean breaks down, the pirates don't eat the tourists. Life finds a way. They're using our own satellites against us. And the clock is ticking.`,
		},
		{
			image: transformWidgetImageToMediaType(images[3], [6, 4]),
			hidePhotoCreditIcon: true,
			caption: `Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minima, quos fuga earum quas blanditiis nobis quibusdam maiores consectetur dolores numquam.`,
		},
	],
};

export const TwoImagesPortait = Template.bind({});
TwoImagesPortait.args = {
	images: [
		{
			image: transformWidgetImageToMediaType(images[0], [2, 3]),
			caption: `Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should. Yeah, but John, if The Pirates of the Caribbean breaks down, the pirates don't eat the tourists. Life finds a way. They're using our own satellites against us. And the clock is ticking.`,
		},
		{
			image: transformWidgetImageToMediaType(images[3], [2, 3]),
			hidePhotoCreditIcon: true,
			caption: `Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minima, quos fuga earum quas blanditiis nobis quibusdam maiores consectetur dolores numquam.`,
		},
	],
};
