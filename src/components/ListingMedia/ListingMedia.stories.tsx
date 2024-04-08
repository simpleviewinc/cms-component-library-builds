import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import { LinkAsset } from '../Link';
import ListingMedia, { ListingMediaProps } from './ListingMedia';

const asset = [
	{
		sources: [
			{
				imageUrl:
					'https://images.unsplash.com/photo-1707343848723-bd87dea7b118?q=80&w=1920&auto=format&fit=crop',
				},
		],
		defaultSource: {
			imageUrl:
				'https://images.unsplash.com/photo-1707343848723-bd87dea7b118?q=80&w=375&auto=format&fit=crop',
		},
		altText: 'alt text 1',
		id: '1',
	},
	{
		sources: [
			{
				imageUrl:
					'https://images.unsplash.com/photo-1611601184963-9d1de9b79ff3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
			},
		],
		defaultSource: {
			imageUrl:
				'https://images.unsplash.com/photo-1611601184963-9d1de9b79ff3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
		},
		altText: 'alt text 2',
		id: '2',
	},
	{
		sources: [
			{
				imageUrl:
					'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
			},
		],
		defaultSource: {
			imageUrl:
				'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2970&q=80',
		},
		altText: 'alt text 3',
		id: '3',
	},
];
const ariaLabel = 'This is an aria-label';
const link: LinkAsset = {
	url: 'https://simpleviewinc.com',
	target: '_blank',
};

export default {
	title: 'System Assets/LEO/Listing Media',
	component: ListingMedia,
} as Meta<typeof ListingMedia>;

const Template: StoryFn<typeof ListingMedia> = (
	args: ListingMediaProps,
) => {
	return (
		<ListingMedia {...args} />
	);
};

export const Default = Template.bind({});
Default.args = {
	asset,
	link,
	'aria-label': ariaLabel,
	aspectRatio: [3, 2],
	hasTripBuilder: false,
	favBtnPadding: 16,
};

export const WithTripBuilder = Template.bind({});
WithTripBuilder.args = {
	asset,
	link,
	hasTripBuilder: true,
	'aria-label': ariaLabel,
	aspectRatio: [3, 2],
	favBtnPadding: 16,
};
