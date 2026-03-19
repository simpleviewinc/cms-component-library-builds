import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import { faArrowUpFromBracket } from '@fortawesome/pro-solid-svg-icons';
import ShareButton, { type ShareButtonProps } from './ShareButton';

export default {
	title: 'UI Controls/Share Button',
	component: ShareButton,
} as Meta<typeof ShareButton>;

const Template: StoryFn<typeof ShareButton> = (
	args: ShareButtonProps,
) => {
	return <ShareButton {...args} />;
};

const defaultArgs: ShareButtonProps = {
	colorVariant: 'light',
	buttonText: '',
	disabled: false,
	'aria-label': 'Share',
	popoverArgs: {
		placement: {
			anchor: 'relative',
			position: 'bottom',
			alignment: 'start',
			gap: 5,
		},
		dismiss: 'auto',
	},
	buttonIcon: {
		def: faArrowUpFromBracket,
	},
	pageUrl: '',
	pageTitle: '',
};

const argTypes = {
	'aria-label': {
		table: {
			defaultValue: { summary: 'Share' },
		},
	},
	popoverArgs: {
		table: {
			type: { summary: 'object' },
			defaultValue: {
				summary: 'See `usePopover` hook documentation',
			},
		},
	},
	pageUrl: {
		table: {
			type: { summary: 'string' },
			defaultValue: { summary: 'The URL of the current page' },
		},
	},
	pageTitle: {
		table: {
			type: { summary: 'string' },
			defaultValue: { summary: 'The title of the current page' },
		},
	},
};

export const Default = Template.bind({});
Default.args = defaultArgs;
Default.argTypes = argTypes;

export const WithText = Template.bind({});
WithText.args = {
	...defaultArgs,
	buttonText: 'Share',
};
WithText.argTypes = argTypes;
