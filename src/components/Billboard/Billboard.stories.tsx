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

export const Slim = Template.bind({});
Slim.args = {
	data: testData.slide,
	variant: 'slim',
	photoCredit: testData.slide.credit,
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

export const Sponsored = Template.bind({});
Sponsored.args = {
	data: {
		...testData.slide,
		isDTN: true,
	},
	variant: 'classic',
	photoCredit: testData.slide.credit,
};
