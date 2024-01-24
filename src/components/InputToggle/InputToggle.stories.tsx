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
	toggleId: 'test',
	toggleName: 'remember-user',
	label: 'Remember me',
	helpText: 'Save my login details for next time.',
};
