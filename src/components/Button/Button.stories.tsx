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

const CustomTemplate: StoryFn<typeof ButtonComponent> = (
	args: ButtonProps,
) => {
	return (
		<>
			<ButtonComponent {...args} />
			<p style={{ marginTop: '1rem' }}>
				Full list of CSS variables for styling the{' '}
				<code>custom</code> variant.
			</p>
			<p>
				Note: If using icons, the icon size(s) can be adjusted
				by declaring the <code>iconSize</code> of the{' '}
				<code>startIcon</code> or <code>endIcon</code> otherwise
				the icons will conform to using the icons specified by
				the button size.
			</p>
			<ul>
				<li>--custom-btn-font-family</li>
				<li>--custom-btn-icon-gap</li>
				<li>--custom-btn-icon-gap</li>
				<li>--custom-btn-border-radius</li>
				<li>--custom-btn-text-decoration</li>
				<li>--custom-btn-border-width</li>
				<li>--custom-btn-text-color</li>
				<li>--custom-btn-text-color-hover</li>
				<li>--custom-btn-text-color-disabled</li>
				<li>--custom-btn-text-color-active</li>
				<li>--custom-btn-bg-color</li>
				<li>--custom-btn-bg-color-hover</li>
				<li>--custom-btn-bg-color-disabled</li>
				<li>--custom-btn-bg-color-active</li>
				<li>--custom-btn-border-color</li>
				<li>--custom-btn-border-focus</li>
				<li>--custom-btn-border-hover</li>
				<li>--custom-btn-border-disabled</li>
				<li>--custom-btn-border-active</li>
				<li>--custom-btn-focus</li>
				<li>--custom-btn-box-shadow</li>
				<li>--custom-btn-inline-padding</li>
				<li>--custom-btn-block-padding</li>
				<li>--custom-btn-align-items</li>
				<li>--custom-btn-margin</li>
				<li>--custom-btn-font-size</li>
				<li>--custom-btn-line-height</li>
				<li>--custom-btn-font-weight</li>
				<li>
					--custom-btn-icon-color // this will change both icon
					colors
				</li>
				<li>
					--custom-btn-start-icon-color // this will change only
					the start icon color
				</li>
				<li>
					--custom-btn-end-icon-color // this will change only
					the end icon color
				</li>
			</ul>
		</>
	);
};

export const CustomButton = CustomTemplate.bind({});
CustomButton.args = {
	size: 'small',
	variant: 'custom',
	startIcon: {
		name: 'home',
		appearance: 'solid',
	},
	endIcon: {
		name: 'chevron-right',
		appearance: 'regular',
	},
	buttonType: 'button',
	label: 'This is a label',
	children: 'Custom Button',
};
