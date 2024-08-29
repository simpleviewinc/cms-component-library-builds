import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import {
	navTree,
	navTreeTheSecond,
} from '../../utils/test-data/navigation/NavTestData';
import CascadingNavigation, {
	type CascadingNavigationProps,
} from './CascadingNavigation';
import { Text } from '../Text';

export default {
	title: 'Widgets/Cascading Navigation',
	component: CascadingNavigation,
} as Meta<typeof CascadingNavigation>;

const Template: StoryFn<typeof CascadingNavigation> = (
	args: CascadingNavigationProps,
) => {
	const { navList } = args;
	const backgroundColor =
		navList.type === 'secondary'
			? 'var(--brand-700)'
			: 'var(--brand-600)';

	return (
		<div
			style={{
				display: 'grid',
				gridTemplateColumns: '304px minmax(0, 1fr)',
				marginBottom: '500px',
				background: backgroundColor,
			}}
		>
			<div
				style={{
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					background: 'var(--brand-800)',
				}}
			>
				<Text
					style={{ color: 'var(--base-white)' }}
					weight='bold'
				>
					Logo Here
				</Text>
			</div>
			<CascadingNavigation {...args} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	navList: {
		items: navTree,
		id: 'nav-tree-1',
	},
};

export const Secondary = Template.bind({});
Secondary.args = {
	navList: {
		items: navTreeTheSecond,
		id: 'nav-tree-2',
		type: 'secondary',
	},
};
