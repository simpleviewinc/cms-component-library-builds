import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';

import SVDate from './Date';

export default {
	title: 'Date',
	component: SVDate,
} as ComponentMeta<typeof SVDate>;

const Template: ComponentStory<typeof SVDate> = (args) => {
	const { children } = args;
	return <SVDate {...args}>{children}</SVDate>;
};

export const Mini = Template.bind({});
Mini.args = {
	date: new Date(),
	format: 'MMM d, yy',
	variant: 'mini',
};

export const PlainDate = Template.bind({});
PlainDate.args = {
	date: new Date(),
	format: 'MMM d, yyyy',
	variant: 'inherit',
};
