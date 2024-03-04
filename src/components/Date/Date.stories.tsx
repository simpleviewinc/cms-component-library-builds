import { Meta, StoryFn } from '@storybook/react';
import React from 'react';

import SVDate, { DateStyleVariants } from './Date';

export default {
	title: 'System Assets/Date',
	component: SVDate,
	argTypes: {
		variant: {
			control: 'select',
			options: Object.keys(DateStyleVariants),
		},
	},
} as Meta<typeof SVDate>;

const Template: StoryFn<typeof SVDate> = (args) => {
	const { children } = args;
	return <SVDate {...args}>{children}</SVDate>;
};

export const Mini = Template.bind({});
Mini.args = {
	date: new Date(),
	format: 'MMM d, yy',
	variant: 'sticker',
};

export const PlainDate = Template.bind({});
PlainDate.args = {
	date: new Date(),
	format: 'MMM d, yyyy',
	variant: 'inherit',
};
