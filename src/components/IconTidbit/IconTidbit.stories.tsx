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

export const Default = Template.bind({});
Default.args = {};
