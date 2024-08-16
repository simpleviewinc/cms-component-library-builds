import React from 'react';
import { Meta } from '@storybook/react';
import useDropdownToggle from './useDropdownToggle';
import { Icon, Text } from '../../components';

const Item = ({
	id,
	depth,
	index,
	baseTitle,
	dropdownOpen,
	handleToggleDropdown,
	hasDropdownMenu = false,
}: {
	id: string;
	depth: number;
	index: number;
	baseTitle: string;
	dropdownOpen: boolean;
	handleToggleDropdown: (ids: string[], depth: number) => void;
	hasDropdownMenu?: boolean;
}) => {
	return (
		<div key={id}>
			<div
				style={{
					display: 'flex',
					alignItems: 'baseline',
					gap: 'var(--space-8)',
				}}
			>
				<Text>
					{baseTitle} {index + 1}
				</Text>

				{hasDropdownMenu && (
					<button
						style={{
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							width: '24px',
							height: '24px',
							padding: 0,
							margin: 0,
							lineHeight: 1,
							background: 'none',
							border: 'none',
						}}
						onClick={() =>
							handleToggleDropdown([id], depth)
						}
					>
						{dropdownOpen ? (
							<Icon
								name='minus-circle'
								appearance='regular'
								iconSize='lg'
							/>
						) : (
							<Icon
								name='plus-circle'
								appearance='solid'
								iconSize='lg'
							/>
						)}
					</button>
				)}
			</div>
		</div>
	);
};

export const Demo = () => {
	const { openDropdowns, handleToggleDropdown } = useDropdownToggle();
	const ids = [
		{
			id: 'ab',
			children: ['cd', 'ef', 'gh'],
		},
		{
			id: 'ij',
			children: ['kl', 'mn', 'op'],
		},
		{
			id: 'qr',
			children: ['st', 'uv', 'wx'],
		},
	];

	return (
		<div
			style={{
				display: 'grid',
				gridTemplateColumns: 'minmax(0, 1fr)',
				gap: 'var(--space-4)',
			}}
		>
			{ids.map((id, index) => {
				const dropdownOpen = !!openDropdowns?.some(
					(dd) => dd === id.id,
				);

				return (
					<>
						<Item
							id={id.id}
							depth={1}
							index={index}
							baseTitle='Test Item'
							dropdownOpen={dropdownOpen}
							handleToggleDropdown={handleToggleDropdown}
							hasDropdownMenu
						/>

						<div
							style={{
								display: dropdownOpen ? 'grid' : 'none',
								gridTemplateColumns: 'minmax(0, 1fr)',
								gap: 'var(--space-4)',
								paddingLeft: 'var(--space-5)',
							}}
						>
							{id.children.map((child, i) => {
								return (
									<div key={child}>
										<Item
											id={child}
											depth={2}
											index={i}
											baseTitle='Test Child Item'
											dropdownOpen={dropdownOpen}
											handleToggleDropdown={
												handleToggleDropdown
											}
											hasDropdownMenu={false}
										/>
									</div>
								);
							})}
						</div>
					</>
				);
			})}
		</div>
	);
};

const meta: Meta = {
	title: 'Hooks/Use Dropdown Toggle',
	component: Demo,
	parameters: {
		docs: {
			description: {
				component:
					'The `useDropdownToggle` hook tracks and updates dropdown states in a navigation with submenus.',
			},
		},
	},
};

export default meta;
