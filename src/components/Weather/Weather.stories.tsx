import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Weather, { type WeatherProps } from './Weather';

export default {
	title: 'Widgets/Weather',
	component: Weather,
} as Meta<typeof Weather>;

const Template: StoryFn<typeof Weather> = (
	args: WeatherProps,
) => {
	return <Weather {...args} />;
};

export const Default = Template.bind({});
Default.args = {};
