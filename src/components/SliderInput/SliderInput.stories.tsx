import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import SliderInput, { type SliderInputProps } from './SliderInput';

export default {
	title: 'System Assets/Inputs/Slider',
	component: SliderInput,
} as Meta<typeof SliderInput>;

const Template: StoryFn<typeof SliderInput> = (
	args: SliderInputProps,
) => {
	return <SliderInput {...args} />;
};

export const Standard = Template.bind({});
Standard.args = {
	label: 'This is a label',
	name: 'slider-input-name',
	id: 'slider-input-example',
	hint: 'This is a hint.',
	min: 0,
	max: 100,
	variant: 'bottom',
	suffix: '%',
	prefix: '',
	step: 5,
	minGap: 20,
	showLabel: true,
	startingValue: 0,
	endingValue: 100,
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
	name: {
		type: { name: 'string', required: true },
		description: 'The name attribute of the input element',
		table: {
			type: {
				summary: 'string',
			},
		},
	},
	step: {
		description:
			'The increment / decrement amount (or step size) between each selectable value on the slider',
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
