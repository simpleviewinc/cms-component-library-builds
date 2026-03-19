import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import Weather, { type WeatherProps } from './Weather';
import { weather } from '../../utils/test-data';

export default {
	title: 'Widgets/Weather',
	component: Weather,
} as Meta<typeof Weather>;

const Template: StoryFn<typeof Weather> = (args: WeatherProps) => {
	return <Weather {...args} />;
};

export const Default = Template.bind({});
Default.args = {
	currentWeather: weather.data.current,
	link: {
		url: 'https://www.simpleviewinc.com',
		target: '_blank',
	},
};
