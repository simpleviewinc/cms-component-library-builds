import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import MobileNavigation, {
	type MobileNavigationProps,
} from './MobileNavigation';
import {
	navTree,
	navTreeTheSecond,
} from '../../utils/test-data/navigation/NavTestData';

export default {
	title: 'Widgets/Mobile and Tablet Navigation',
	component: MobileNavigation,
} as Meta<typeof MobileNavigation>;

const Template: StoryFn<typeof MobileNavigation> = (
	args: MobileNavigationProps,
) => {
	return (
		<div
			style={{
				maxWidth: '834px',
				margin: '0 auto',
			}}
		>
			<MobileNavigation {...args} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	navLists: [
		{ items: navTree, id: 'nav-tree-1' },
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
