import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import FilterTagComponent, { type FilterTagProps } from './FilterTag';

export default {
	title: 'UI Controls/LEO/Filter Tag',
	component: FilterTagComponent,
} as Meta<typeof FilterTagComponent>;

const Template: StoryFn<typeof FilterTagComponent> = (
	args: FilterTagProps,
) => {
	return (
		<div style={{ maxWidth: 375 }}>
			<FilterTagComponent {...args} />
		</div>
	);
};

export const FilterTag = Template.bind({});
FilterTag.args = {
	title: 'Label',
	size: 'sm',
	variant: 'gray',
	disabled: false,
};
FilterTag.argTypes = {
	disabled: {
		description: 'Whether the filter tag is disabled.',
		table: {
			type: { summary: 'boolean' },
			defaultValue: { summary: 'false' },
		},
	},
	'aria-label': {
		table: {
			defaultValue: { summary: 'Remove filter "{title}"' },
		},
	},
};
