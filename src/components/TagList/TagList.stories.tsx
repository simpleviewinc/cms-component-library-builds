import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import TagList from './TagList';

export default {
	title: 'Components/UI/Patterns/TagList',
	component: TagList,
} as ComponentMeta<typeof TagList>;

const Template: ComponentStory<typeof TagList> = (args) => {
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
