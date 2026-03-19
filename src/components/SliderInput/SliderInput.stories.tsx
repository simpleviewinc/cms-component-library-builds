import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import SliderInput, { type SliderInputProps } from './SliderInput';

export default {
	title: 'UI Controls/Inputs/Slider',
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
	startName: 'slider-input-start-name',
	endName: 'slider-input-end-name',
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
};

export const NumberInputFields = Template.bind({});
NumberInputFields.args = {
	label: 'This is a label',
	startName: 'slider-input-start-name',
	endName: 'slider-input-end-name',
	id: 'slider-input-example',
	min: 0,
	max: 100,
	variant: 'none',
	suffix: '',
	prefix: '$',
	step: 5,
	minGap: 20,
	showLabel: true,
	startingValue: 0,
	endingValue: 100,
	showInputs: true,
	minInputText: 'Min Price',
	maxInputText: 'Max Price',
};
NumberInputFields.argTypes = {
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
};
