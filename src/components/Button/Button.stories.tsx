import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import ButtonComponent, { type ButtonProps } from './Button';

export default {
	title: 'UI Controls/Button',
	component: ButtonComponent,
} as Meta<typeof ButtonComponent>;

const Template: StoryFn<typeof ButtonComponent> = (
	args: ButtonProps,
) => {
	return <ButtonComponent {...args} />;
};

export const Button = Template.bind({});
Button.args = {
	size: 'medium',
	variant: 'primary',
	startIcon: {
		name: 'dinosaur',
		appearance: 'solid',
	},
	endIcon: {
		name: 'angle-right',
		appearance: 'regular',
	},
	buttonType: 'button',
	label: 'This is a label',
	children: 'Click Me',
};

export const IconButton = Template.bind({});
IconButton.args = {
	size: 'medium',
	variant: 'primary',
	startIcon: {
		name: 'face-sunglasses',
		appearance: 'solid',
	},
	buttonType: 'button',
	label: 'This is a label',
};
