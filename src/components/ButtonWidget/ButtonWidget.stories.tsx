import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import ButtonWidget, { type ButtonWidgetProps } from './ButtonWidget';
import { LinkProps } from '../Link';

type ButtonWidgetStoryArgs = ButtonWidgetProps & {
	width: number;
};

export default {
	title: 'Widgets/Button Widget',
	component: ButtonWidget,
} as Meta<typeof ButtonWidget>;

const Template: StoryFn<ButtonWidgetStoryArgs> = (
	args: ButtonWidgetStoryArgs,
) => {
	const { width, ...rest } = args;

	return (
		<ButtonWidget
			{...rest}
			style={{ maxWidth: `${width}px` }}
		/>
	);
};

const link: LinkProps = {
	to: {
		url: 'https://www.simpleviewinc.com/',
		target: '_blank',
	},
	variant: 'primary',
	size: 'small',
};

export const Default = Template.bind({});
Default.args = {
	link,
	buttonText: 'Life, uh, finds a way',
	width: 900,
};
Default.argTypes = {
	width: {
		control: {
			type: 'number',
			min: 100,
			max: 2000,
			step: 100,
		},
		description:
			'For Storybook testing only and is not a part of the Button Widget component. Sets the max-width (px) of the parent container.',
	},
};
