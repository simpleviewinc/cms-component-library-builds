import React, { useEffect, useState } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import InputToggle from './InputToggle';

export default {
	title: 'System Assets/Inputs/Toggles',
	component: InputToggle,
} as Meta<typeof InputToggle>;

const FoundationsTemplate: StoryFn<typeof InputToggle> = (args) => {
	// Allows initialState to update state when UI controls used in Storybook purposes
	const { initialState } = { ...args };
	const [count, setCount] = useState(0);
	useEffect(() => {
		setCount((prev) => prev + 1);
	}, [initialState]);

	return (
		<InputToggle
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
	helpText: 'Save my login details for next time.',
  toggleSize: 'small',
  disabled: false,
  initialState: false,
};

Standard.argTypes = {
	id: {
    description: "Sets the unique id of the toggle.",
    table: {
      type: {
        summary: 'string',
      },
      required: true
    },
  },
	name: {
    description: "Sets the name of the toggle.",
    table: {
      type: {
        summary: 'string',
      },
      required: true
    },
  },
	disabled: {
    description: "Boolean to disable the user interacting with the toggle.",
    table: {
      type: {
        summary: 'boolean',
      },
      required: false
    },
  },
};
