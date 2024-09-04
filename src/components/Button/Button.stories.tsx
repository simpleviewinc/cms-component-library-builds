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

const UnstyledTemplate: StoryFn<typeof ButtonComponent> = (
	args: ButtonProps,
) => {
	return (
		<>
			<ButtonComponent {...args} />
			<p style={{ marginTop: '1rem' }}>
				Full list of CSS variables for styling the{' '}
				<code>unstyled</code> variant.
			</p>
			<p>
				Note: If using icons, the icon size(s) can be adjusted
				by declaring the <code>iconSize</code> of the{' '}
				<code>startIcon</code> or <code>endIcon</code> otherwise
				the icons will conform to using the icons specified by
				the button size.
			</p>
			<ul>
				<li>--unstyled-font-family</li>
				<li>--unstyled-icon-gap</li>
				<li>--unstyled-icon-gap</li>
				<li>--unstyled-border-radius</li>
				<li>--unstyled-text-decoration</li>
				<li>--unstyled-border-width</li>
				<li>--unstyled-text-color</li>
				<li>--unstyled-text-color-hover</li>
				<li>--unstyled-text-color-disabled</li>
				<li>--unstyled-text-color-active</li>
				<li>--unstyled-bg-color</li>
				<li>--unstyled-bg-color-hover</li>
				<li>--unstyled-bg-color-disabled</li>
				<li>--unstyled-bg-color-active</li>
				<li>--unstyled-border-color</li>
				<li>--unstyled-border-focus</li>
				<li>--unstyled-border-hover</li>
				<li>--unstyled-border-disabled</li>
				<li>--unstyled-border-active</li>
				<li>--unstyled-focus</li>
				<li>--unstyled-box-shadow</li>
				<li>--unstyled-inline-padding</li>
				<li>--unstyled-block-padding</li>
				<li>--unstyled-align-items</li>
				<li>--unstyled-margin</li>
				<li>--unstyled-font-size</li>
				<li>--unstyled-line-height</li>
				<li>--unstyled-font-weight</li>
				<li>
					--unstyled-icon-color // this will change both icon
					colors
				</li>
				<li>
					--unstyled-start-icon-color // this will change only
					the start icon color
				</li>
				<li>
					--unstyled-end-icon-color // this will change only
					the end icon color
				</li>
			</ul>
		</>
	);
};

export const UnstyledButton = UnstyledTemplate.bind({});
UnstyledButton.args = {
	size: 'small',
	variant: 'unstyled',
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
	children: 'Unstyled Button',
};
