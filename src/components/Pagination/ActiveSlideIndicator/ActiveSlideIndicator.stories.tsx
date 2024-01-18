import { Meta, StoryFn } from '@storybook/react';
import React from 'react';

import ActiveSlideIndicator from './ActiveSlideIndicator';

export default {
	title: 'System Assets/Pagination/Active Slide Indicator',
	component: ActiveSlideIndicator,
} as Meta<typeof ActiveSlideIndicator>;

const Template: StoryFn<typeof ActiveSlideIndicator> = (args) => {
	return (
		<div
			style={{
				backgroundColor: '#53389e',
				width: '12rem',
				height: '3rem',
				display: 'flex',
				alignItems: 'center',
			}}
		>
			<ActiveSlideIndicator {...args} />
		</div>
	);
};
export const IndicatorDots = Template.bind({});
IndicatorDots.args = {
	size: 'small',
	activeSlide: 0,
	totalSlides: 5,
};
