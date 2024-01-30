import React, { useState } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import RadioButton from './RadioButton';

export default {
	title: 'System Assets/Inputs/RadioButton',
	component: RadioButton,
} as Meta<typeof RadioButton>;

const FoundationsTemplate: StoryFn<typeof RadioButton> = (args) => {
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
	value: {
		description:
			'Sets the value.',
			type: { name: 'string' },
		table: {
			type: {
				summary: 'string',
			},
		},
	},
};
