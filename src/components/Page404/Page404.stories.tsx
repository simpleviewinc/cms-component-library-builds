import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import Page404, { type Page404Props } from './Page404';
import { DataType } from '../../types/data-types';
import {
	lodging,
	restaurant,
	attraction,
	event,
} from '../../utils/test-data';

const data: DataType[] = [
	{
		hasTripBuilder: true,
		...lodging,
		title: 'Hotels',
	},
	{
		hasTripBuilder: true,
		...restaurant,
		title: 'Restaurants',
	},
	{ hasTripBuilder: true, ...event, title: 'Things To Do' },
	{
		hasTripBuilder: true,
		...attraction,
		title: 'Attractions',
	},
];

export default {
	title: 'Modules/404 Page',
	component: Page404,
	parameters: {
		layout: 'fullscreen',
	},
} as Meta<typeof Page404>;

const Template: StoryFn<typeof Page404> = (
	args: Omit<Page404Props, 'onSearchChange'>,
) => {
	const onSearchChange = (query: string) => {
		// eslint-disable-next-line no-console
		console.log(`The search query is: '${query}'.`);
	};
	return (
		<Page404
			{...args}
			onSearchQueryChange={onSearchChange}
		/>
	);
};

export const Default = Template.bind({});
Default.args = {
	title: '404 - Page Not Found',
	subtitle:
		"Oops, you've entered the unknown. There's nothing to see here.",
	rowProps: {
		dataArray: data,
		componentType: 'iconTile',
		fullwidth: true,
	},
};

Default.argTypes = {
	onSearchQueryChange: {
		control: {
			disable: true,
		},
	},
};
