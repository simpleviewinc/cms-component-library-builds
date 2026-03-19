import { Meta, StoryFn } from '@storybook/react-webpack5';
import React from 'react';

import ActiveSlideIndicator from './ActiveSlideIndicator';

export default {
	title: 'System Assets/Pagination/Active Slide Indicator',
	component: ActiveSlideIndicator,
} as Meta<typeof ActiveSlideIndicator>;

const Template: StoryFn<typeof ActiveSlideIndicator> = (args) => {
	return <ActiveSlideIndicator {...args} />;
};
export const IndicatorDots = Template.bind({});
IndicatorDots.args = {
	size: 'small',
	activeSlide: 0,
	totalSlides: 5,
	colorVariant: 'light',
};
IndicatorDots.globals = {
	backgrounds: {
		value: 'dark',
	},
};
