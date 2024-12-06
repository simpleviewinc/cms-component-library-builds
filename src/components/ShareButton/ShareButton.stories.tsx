import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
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

export const Default = Template.bind({});
Default.args = {
	colorVariant: 'light',
	buttonText: 'Share',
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
    name: 'arrow-up-from-bracket',
    appearance: 'solid',
  },
  pageUrl: '',
  pageTitle: '',
};
