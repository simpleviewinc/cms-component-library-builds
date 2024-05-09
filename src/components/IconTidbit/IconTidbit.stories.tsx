import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import IconTidbit, { type IconTidbitProps } from './IconTidbit';

export default {
	title: 'Widgets/Icon Tidbit',
	component: IconTidbit,
} as Meta<typeof IconTidbit>;

const Template: StoryFn<typeof IconTidbit> = (
	args: IconTidbitProps,
) => {
	return <IconTidbit {...args} />;
};

export const Icon = Template.bind({});
Icon.args = {
	icon: {
		name: 'paw',
		appearance: 'solid',
	},
	title: 'Title',
	description: 'Description',
	sizeVariant: 'md',
	heading: 3,
	iconLabel: 'Paw icon',
	link: {
		url: 'https://simpleviewinc.com',
		target: '_blank',
	},
};

export const Numeral = Template.bind({});
Numeral.args = {
	icon: 13,
	title: 'Title',
	description: 'Description',
	sizeVariant: 'md',
	heading: 3,
	iconLabel: 'Number 13',
	link: {
		url: 'https://simpleviewinc.com',
		target: '_blank',
	},
};
