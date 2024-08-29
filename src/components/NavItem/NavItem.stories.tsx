import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import NavItem, { type NavItemProps } from './NavItem';
import { navTree } from '../../utils/test-data/navigation/NavTestData';
import useDropdownToggle from '../../hooks/useDropdownToggle';

type DemoProps = {
	items: NavItemProps[];
};

const Demo = ({ items }: DemoProps) => {
	const { openDropdowns, handleToggleDropdown, setOpenDropdowns } =
		useDropdownToggle();

	return (
		<ul
			style={{
				display: 'grid',
				gridTemplateColumns: 'minmax(0, 1fr)',
				gap: 'var(--space-4)',
				padding: 0,
				margin: 0,
				listStyle: 'none',
			}}
		>
			{items.map((item) => {
				return (
					<NavItem
						key={item.data.id}
						openDropdowns={openDropdowns}
						toggleDropdownOpen={handleToggleDropdown}
						setOpenDropdowns={setOpenDropdowns}
						useDropdownHeightTransitions={false}
						{...item}
					/>
				);
			})}
		</ul>
	);
};

const meta: Meta = {
	title: 'System Assets/Nav Item',
	component: Demo,
	parameters: {
		docs: {
			description: {
				component:
					'NavItem renders a recursive nav tree for use in main site navigations.',
			},
		},
	},
};

export default meta;

const Template: StoryFn<DemoProps> = ({ items }: DemoProps) => (
	<Demo items={items} />
);

export const Default = Template.bind({});
Default.args = {
	items: navTree,
};
