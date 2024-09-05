import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Billboard from './Billboard';
import { BillboardProps } from './billboard-types';
import * as testData from '../../utils/test-data';

export default {
	title: 'Widgets/Billboard',
	component: Billboard,
} as Meta<typeof Billboard>;

const Template: StoryFn<typeof Billboard> = (args: BillboardProps) => {
	return <Billboard {...args} />;
};

export const Classic = Template.bind({});
Classic.args = {
	data: testData.slide,
	variant: 'classic',
	photoCredit: testData.slide.credit,
};
Classic.argTypes = {
	hideDescription: {
		table: {
			disable: true,
		},
	},
};

export const Slim = Template.bind({});
Slim.args = {
	data: testData.slide,
	variant: 'slim',
	photoCredit: testData.slide.credit,
};
Slim.argTypes = {
	hideDescription: {
		table: {
			disable: true,
		},
	},
	hideSubtitle: {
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

export const Video = Template.bind({});
Video.args = {
	data: testData.video,
	variant: 'video',
	photoCredit: testData.video.credit,
	titleGraphic: {
		url: 'https://assets.simpleviewinc.com/simpleview/image/upload/v1/clients/base/cactus_icon_7d3ee40f-f03e-4fac-8877-0665f0736770.png',
		id: String(Date.now()),
	},
	video: {
		url: 'https://cdn.glitch.me/cf562e80-be8c-4e9a-9127-9c9274ecf553%2FSimpleview%202014%20Overview.mp4',
	},
};
Video.parameters = {
	layout: 'fullscreen',
};

export const Carousel = Template.bind({});
Carousel.args = {
	data: [
		testData.slide,
		testData.navItem,
		testData.blog,
		testData.accommodation,
		testData.offer,
		testData.event,
	],
	variant: 'carousel',
	photoCredit: testData.slide.credit,
};
Carousel.argTypes = {
	hideDescription: {
		table: {
			disable: true,
		},
	},
	photoCredit: {
		table: {
			disable: true,
		},
	},
};

export const Mosaic = Template.bind({});
Mosaic.args = {
	data: [
		testData.slide,
		testData.blog,
		{
			...testData.accommodation,
			isDTN: false,
		},
		testData.offer,
		testData.event,
	],
	variant: 'mosaic',
};
Mosaic.argTypes = {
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
	buttonText: {
		table: {
			disable: true,
		},
	},
};

export const Sponsored = Template.bind({});
Sponsored.args = {
	data: {
		...testData.slide,
		isDTN: true,
	},
	variant: 'classic',
	photoCredit: testData.slide.credit,
};
Sponsored.argTypes = {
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
};
