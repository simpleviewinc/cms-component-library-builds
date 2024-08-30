import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import ButtonWidget, { type ButtonWidgetProps } from './ButtonWidget';
import { LinkProps } from '../Link';

export default {
	title: 'Widgets/Button Widget',
	component: ButtonWidget,
} as Meta<typeof ButtonWidget>;

const Template: StoryFn<typeof ButtonWidget> = (
	args: ButtonWidgetProps,
) => {
	return <ButtonWidget {...args} />;
};

const link: LinkProps = {
	to: {
		url: 'https://www.simpleviewinc.com/',
		target: '_blank',
	},
	variant: 'primary',
};

export const Default = Template.bind({});
Default.args = {
	link,
	buttonText: 'Life, uh, finds a way',
};

export const WithIcons = Template.bind({});
WithIcons.args = {
	link,
	buttonText: 'Life, uh, finds a way',
	startIcon: {
		name: 'dinosaur',
	},
	endIcon: {
		name: 'magnifying-glass',
	},
};
