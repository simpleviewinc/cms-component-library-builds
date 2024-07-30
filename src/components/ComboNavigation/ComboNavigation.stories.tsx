import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { navTree } from '../../utils/test-data';
import ComboNavigation, {
	type ComboNavigationProps,
} from './ComboNavigation';

export default {
	title: 'StoryPath',
	component: ComboNavigation,
} as Meta<typeof ComboNavigation>;

const Template: StoryFn<typeof ComboNavigation> = (
	args: ComboNavigationProps,
) => {
	return <ComboNavigation {...args} />;
};

export const Default = Template.bind({});
Default.args = { navItems: navTree };
