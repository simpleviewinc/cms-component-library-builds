import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import {
	navTree,
	navTreeTheSecond,
} from '../../utils/test-data/navigation/NavTestData';
import ComboNavigation, {
	type ComboNavigationProps,
} from './ComboNavigation';

export default {
	title: 'Widgets/Combo Navigation',
	component: ComboNavigation,
} as Meta<typeof ComboNavigation>;

const Template: StoryFn<typeof ComboNavigation> = (
	args: ComboNavigationProps,
) => {
	return <ComboNavigation {...args} />;
};

export const Default = Template.bind({});
Default.args = {
	navLists: [
		{
			items: navTree,
			id: 'nav-tree-1',
		},
		{
			items: navTreeTheSecond,
			id: 'nav-tree-2',
			type: 'secondary',
		},
	],
};
Default.parameters = {
	layout: 'fullscreen',
};
