import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Page404, { type Page404Props } from './Page404';
import { DataType } from '../../types/data-types';
import { accommodation, restaurant, attraction, event, listingsCategoryMap } from '../../utils/test-data';

const data: DataType[] = [
	{
		hasTripBuilder: true,
		...accommodation,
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
  const onSearchChange = (query:string) => {
		// eslint-disable-next-line no-console
		console.log(query);
  };
  return <Page404 {...args} onSearchQueryChange={onSearchChange} />;
};

export const Default = Template.bind({});
Default.args = {
	title: '404',
  subtitle: "Oops, you've entered the unknown. There's nothing to see here.",
	rowProps: {
		dataArray: data,
		listingsCategoryMap,
		componentType: 'iconTile',
    fullwidth: true
	},
	searchProps: {
		label: 'This is a label',
		name: 'text-input-example',
		id: 'text-input-example',
		placeholder: 'Search for something',
		labelHidden: false,
	},
};

Default.argTypes = {
	onSearchQueryChange: {
		control: {
			disable: true,
		},
	},
};
