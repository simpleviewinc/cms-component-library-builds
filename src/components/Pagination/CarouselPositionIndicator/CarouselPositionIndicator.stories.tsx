import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import CarouselPositionIndicator, {
	type CarouselPositionIndicatorProps,
} from './CarouselPositionIndicator';

export default {
	title: 'System Assets/Pagination/Carousel Position Indicator',
	component: CarouselPositionIndicator,
} as Meta<typeof CarouselPositionIndicator>;

const Template: StoryFn<typeof CarouselPositionIndicator> = (
	args: CarouselPositionIndicatorProps,
) => {
	return <CarouselPositionIndicator {...args} />;
};

export const Default = Template.bind({});
Default.args = {
	page: 1,
	totalPages: 4,
};
Default.argTypes = {
	page: {
		defaultValue: {
			summary: 1,
		},
	},
	'aria-label': {
		defaultValue: {
			summary: 'Page X of Y',
		},
	},
};
