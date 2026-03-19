import { Meta, StoryFn } from '@storybook/react-webpack5';
import React from 'react';
import TagList from './TagList';

export default {
	title: 'Widgets/Tag List',
	component: TagList,
} as Meta<typeof TagList>;

const Template: StoryFn<typeof TagList> = (args) => {
	const { tags } = args;
	return (
		<div style={{ paddingBlockEnd: 200 }}>
			<TagList
				{...args}
				tags={tags}
			/>
		</div>
	);
};

export const Standard = Template.bind({});
Standard.args = {
	tags: [
		{
			title: 'Hiking',
		},
		{
			title: 'Dog Friendly',
			link: { url: 'https://www.google.com' },
		},
		{
			title: 'Free Parking',
			link: { url: 'https://www.google.com' },
		},
		{
			title: 'Outdoor',
		},
		{
			title: 'Local Favorite',
		},
		{
			title: 'Free',
			link: { url: 'https://www.google.com' },
		},
		{
			title: 'Activity',
			link: { url: 'https://www.google.com' },
		},
		{
			title: 'Bike Friendly',
		},
		{
			title: 'Waterfalls',
			link: { url: 'https://www.google.com' },
		},
	],
};
