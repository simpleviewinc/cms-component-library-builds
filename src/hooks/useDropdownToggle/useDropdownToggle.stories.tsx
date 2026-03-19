import React from 'react';
import { Meta } from '@storybook/react-webpack5';
import { faMinusCircle } from '@fortawesome/pro-regular-svg-icons';
import { faPlusCircle } from '@fortawesome/pro-solid-svg-icons';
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
								def={faMinusCircle}
								iconSize='lg'
							/>
						) : (
							<Icon
								def={faPlusCircle}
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

const description = `
The \`useDropdownToggle\` hook tracks and updates dropdown states in a navigation with submenus.
					
The hook returns three items: \`openDropdowns\`, \`handleToggleDropdown\`, and \`setOpenDropdowns\`. Their utilities are outlined below.

#### **\`openDropdowns: string[]\`**
An array of dropdown IDs, each of whose dropdown is currently open.

#### **\`handleToggleDropdown: (ids: string[], depth: number) => void\`**
A function to toggle dropdowns.

\`ids\` is an array of dropdown IDs which should contain the following:

- The toggled dropdown's ID
- The IDs of any descendant dropdowns that should be affected (optional). Descendant dropdown IDs are typically passed in when the top-level dropdown is being closed and all its descendant dropdowns should also be closed.

\`depth\` is the depth in the nav tree of the toggled dropdown.

#### **\`setOpenDropdowns: React.Dispatch<React.SetStateAction<string[] | null>>\`**

The state setter function for \`openDropdowns\`. This is not always needed, but it's there just in case.
`;

export default {
	title: 'Hooks/Use Dropdown Toggle',
	component: Demo,
	parameters: {
		docs: {
			description: {
				component: description,
			},
		},
	},
} as Meta<typeof Demo>;
