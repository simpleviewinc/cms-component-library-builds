import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import FilterTagComponent, { type FilterTagProps } from './FilterTag';

export default {
	title: 'System Assets/LEO/Filter Tag',
	component: FilterTagComponent,
} as Meta<typeof FilterTagComponent>;

const Template: StoryFn<typeof FilterTagComponent> = (
	args: FilterTagProps,
) => {
	return <FilterTagComponent {...args} />;
};

export const FilterTag = Template.bind({});
FilterTag.args = {
	title: 'Label',
	size: 'sm',
	variant: 'gray',
};
FilterTag.argTypes = {
	'aria-label': {
		table: {
			defaultValue: { summary: 'Remove filter "{title}"' },
		},
	},
};
