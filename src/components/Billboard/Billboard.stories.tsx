import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import Billboard from './Billboard';
import { BillboardProps } from './billboard-types';
import * as testData from '../../utils/test-data';
import { createMediaFromAsset } from '../../stories/utils/createMediaFromAsset';

export default {
	title: 'Widgets/Billboard',
	component: Billboard,
} as Meta<typeof Billboard>;

const Template: StoryFn<typeof Billboard> = (args: BillboardProps) => {
	return <Billboard {...args} />;
};

const slideArray = [
	{
		id: String(testData.slide.recid),
		title: testData.slide.title,
		asset: createMediaFromAsset(testData.slide.asset),
		description: testData.slide.description,
		sponsored: testData.slide.isDTN,
		link: testData.slide.link,
		subtitle: testData.slide.subtitle,
		ctaLabel: testData.slide.ctaLabel,
		credit: testData.slide.credit,
	},
	{
		id: String(testData.navItem.recid),
		title: testData.navItem.title,
		asset: createMediaFromAsset(testData.navItem.asset),
		description: testData.navItem.description,
		sponsored: testData.navItem.isDTN,
		link: testData.navItem.link,
		subtitle: testData.navItem.subtitle,
		ctaLabel: testData.navItem.ctaLabel,
	},
	{
		id: String(testData.blog.recid),
		title: testData.blog.title,
		asset: createMediaFromAsset(testData.blog.asset),
		description: testData.blog.description,
		sponsored: testData.blog.isDTN,
		link: testData.blog.link,
		subtitle: testData.blog.subtitle,
		ctaLabel: testData.blog.ctaLabel,
	},
	{
		id: String(testData.restaurant.recid),
		title: testData.restaurant.title,
		asset: createMediaFromAsset(testData.restaurant.asset),
		description: testData.restaurant.description,
		sponsored: testData.restaurant.isDTN,
		link: testData.restaurant.link,
		subtitle: testData.restaurant.subtitle,
		ctaLabel: testData.restaurant.ctaLabel,
	},
	{
		id: String(testData.offer.recid),
		title: testData.offer.title,
		asset: createMediaFromAsset(testData.offer.asset),
		description: testData.offer.description,
		sponsored: testData.offer.isDTN,
		link: testData.offer.link,
		subtitle: testData.offer.subtitle,
		ctaLabel: testData.offer.ctaLabel,
	},
	{
		id: String(testData.event.recid),
		title: testData.event.title,
		asset: createMediaFromAsset(testData.event.asset),
		description: testData.event.description,
		sponsored: testData.event.isDTN,
		link: testData.event.link,
		subtitle: testData.event.subtitle,
		ctaLabel: testData.event.ctaLabel,
	},
];

const hideVideoControl = {
	titleGraphic: {
		table: {
			disable: true,
		},
	},
	video: {
		table: {
			disable: true,
		},
	},
};

const hidePhotoCrediControl = {
	photoCredit: {
		table: {
			disable: true,
		},
	},
	hidePhotoCreditIcon: {
		table: {
			disable: true,
		},
	},
};

const hideButtonAndDescription = {
	hideDescription: {
		table: {
			disable: true,
		},
	},
	hideButtonLink: {
		table: {
			disable: true,
		},
	},
	buttonText: {
		table: {
			disable: true,
		},
	},
};

export const Classic = Template.bind({});
Classic.args = {
	data: slideArray[0],
	variant: 'classic',
	photoCredit: testData.slide.credit,
};

export const Slim = Template.bind({});
Slim.args = {
	data: {
		id: String(testData.slide.recid),
		title: testData.slide.title,
		asset: createMediaFromAsset(testData.slide.asset),
	},
	variant: 'slim',
	photoCredit: testData.slide.credit,
};
Slim.argTypes = {
	hideSubtitle: {
		table: {
			disable: true,
		},
	},
	...hideVideoControl,
	...hideButtonAndDescription,
};

export const Video = Template.bind({});
Video.args = {
	data: {
		id: String(testData.video.recid),
		title: testData.video.title,
		asset: createMediaFromAsset(testData.video.asset),
		description: testData.video.description,
		sponsored: !!testData.video.isDTN,
		link: testData.video.link,
		subtitle: testData.video.subtitle,
	},
	variant: 'video',
	photoCredit: testData.video.credit,
	titleGraphic: {
		url: 'https://assets.simpleviewinc.com/simpleview/image/upload/v1/clients/base/cactus_icon_7d3ee40f-f03e-4fac-8877-0665f0736770.png',
		id: String(Date.now()),
	},
	video: {
		url: 'https://player.vimeo.com/progressive_redirect/playback/1129855518/rendition/1080p/file.mp4?loc=external&log_user=0&signature=189d6551a90cbeb7f9829474d062ab43ee801a8e5738376496e61c7f17c69b8e',
	},
};
Video.parameters = {
	layout: 'fullscreen',
};

export const Carousel = Template.bind({});
Carousel.args = {
	data: slideArray,
	variant: 'carousel',
	photoCredit: testData.slide.credit,
};
Carousel.argTypes = {
	...hideVideoControl,
	...hidePhotoCrediControl,
};

export const Mosaic = Template.bind({});
Mosaic.args = {
	data: slideArray,
	variant: 'mosaic',
};
Mosaic.argTypes = {
	...hideVideoControl,
	...hidePhotoCrediControl,
	...hideButtonAndDescription,
};

export const Sponsored = Template.bind({});
Sponsored.args = {
	data: {
		...slideArray[0],
		sponsored: true,
	},
	variant: 'classic',
	photoCredit: testData.slide.credit,
};
Sponsored.argTypes = {
	hideButtonLink: {
		table: {
			disable: true,
		},
	},
	...hideVideoControl,
};
