import React, { useState } from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import RadioButton from './RadioButton';

export default {
	title: 'UI Controls/Inputs/Radio Button',
	component: RadioButton,
} as Meta<typeof RadioButton>;

const Template: StoryFn<typeof RadioButton> = (args) => {
	// Allows checked to toggle via UI Story controls
	const [isChecked, setisChecked] = useState(false);

	const handleChange = () => {
		setisChecked((prev) => !prev);
	};

	return (
		<RadioButton
			onChange={handleChange}
			checked={isChecked}
			{...args}
		/>
	);
};

export const Standard = Template.bind({});
Standard.args = {
	id: 'test',
	name: 'remember-user',
	label: 'Remember me',
	hint: 'Save my login details for next time.',
	sizeVariant: 'sm',
	disabled: false,
};

export const Buttons = Template.bind({});
Buttons.args = {
	id: 'test',
	name: 'remember-user',
	label: 'Remember me',
	hint: 'Save my login details for next time.',
	sizeVariant: 'md',
	variant: 'button',
	disabled: false,
};

Standard.argTypes = {
	id: {
		description: 'Sets the unique id of the radio button.',
		type: { name: 'string', required: true },
		table: {
			type: {
				summary: 'string',
			},
		},
	},
	name: {
		description: 'Sets the name of the radio button.',
		type: { name: 'string', required: true },
		table: {
			type: {
				summary: 'string',
			},
		},
	},
	disabled: {
		description:
			'Boolean to disable the user interacting with the radio button.',
		table: {
			type: {
				summary: 'boolean',
			},
		},
	},
	value: {
		description: 'Sets the value.',
		type: { name: 'string' },
		table: {
			type: {
				summary: 'string',
			},
		},
	},
};
