import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import SliderInput, { type SliderInputProps } from './SliderInput';

export default {
	title: 'System Assets/Inputs/Slider',
	component: SliderInput,
} as Meta<typeof SliderInput>;

const Template: StoryFn<typeof SliderInput> = (args: SliderInputProps) => {
	return <SliderInput {...args} />;
};

export const Standard = Template.bind({});
Standard.args = {
	label: 'This is a label',
	id: 'text-input-example',
	hint: 'This is a hint.',
  min: 0,
  max: 100,
	variant: 'bottom',
	disabled: false,
  suffix: '%',
	step: 1,
};
Standard.argTypes = {
	label: {
		type: { name: 'string', required: true },
	},
	id: {
		description: 'The ID attribute of the input element',
		table: {
			type: {
				summary: 'string',
			},
		},
	},
	step: {
		description: 'The increment / decrement amount (or step size) between each selectable value on the slider',
		table: {
			type: {
				summary: 'number',
			},
		},
	},
	min: {
		description: 'The minimum value on the slider',
		table: {
			type: {
				summary: 'number',
			},
		},
	},
	max: {
		description: 'The maximum value on the slider',
		table: {
			type: {
				summary: 'number',
			},
		},
	},
};
