import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import Checkbox from './Checkbox';
import PriceScale from '../PriceScale';

export default {
	title: 'UI Controls/Checkbox',
	component: Checkbox,
} as Meta<typeof Checkbox>;

const FoundationsTemplate: StoryFn<typeof Checkbox> = (args) => {
	return <Checkbox {...args} />;
};

export const Standard = FoundationsTemplate.bind({});
Standard.args = {
	id: 'test',
	name: 'remember-user',
	label: 'Remember me',
	hint: 'Save my login details for next time.',
	variant: 'sm',
	disabled: false,
};

Standard.argTypes = {
	id: {
		description: 'Sets the unique id of the toggle.',
		type: { name: 'string', required: true },
		table: {
			type: {
				summary: 'string',
			},
		},
	},
	name: {
		description: 'Sets the name of the toggle.',
		type: { name: 'string', required: true },
		table: {
			type: {
				summary: 'string',
			},
		},
	},
	disabled: {
		description:
			'Boolean to disable the user interacting with the toggle.',
		table: {
			type: {
				summary: 'boolean',
			},
		},
	},
};

export const Children = FoundationsTemplate.bind({});
Children.args = {
	id: 'price-3',
	name: 'price-3',
	label: 'Price: 3 out of 5',
	variant: 'sm',
	children: <PriceScale level={3} />,
	disabled: false,
};

Children.argTypes = {
	id: {
		description: 'Sets the unique id of the toggle.',
		type: { name: 'string', required: true },
		table: {
			type: {
				summary: 'string',
			},
		},
	},
	name: {
		description: 'Sets the name of the toggle.',
		type: { name: 'string', required: true },
		table: {
			type: {
				summary: 'string',
			},
		},
	},
	disabled: {
		description:
			'Boolean to disable the user interacting with the toggle.',
		table: {
			type: {
				summary: 'boolean',
			},
		},
	},
};
