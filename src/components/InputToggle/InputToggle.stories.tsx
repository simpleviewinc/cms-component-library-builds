import React, { useEffect, useState } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import InputToggle from './InputToggle';

export default {
	title: 'System Assets/Inputs/Toggles',
	component: InputToggle,
} as Meta<typeof InputToggle>;

const FoundationsTemplate: StoryFn<typeof InputToggle> = (args) => {
	// Allows initialState to update state when UI controls used in Storybook purposes
	const { defaultChecked } = { ...args };
	const [count, setCount] = useState(0);
	useEffect(() => {
		setCount((prev) => prev + 1);
	}, [defaultChecked]);

	return (
		<InputToggle checked
			key={count}
			{...args}
		/>
	);
};

export const Standard = FoundationsTemplate.bind({});
Standard.args = {
	id: 'test',
	name: 'remember-user',
	label: 'Remember me',
	hint: 'Save my login details for next time.',
	variant: 'sm',
	disabled: false,
  defaultChecked: false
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
