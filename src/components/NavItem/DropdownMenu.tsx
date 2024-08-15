/* eslint-disable import/no-cycle */
import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import { DropdownMenuProps } from './nav-item-types';
import NavItem from './NavItem';
import styles from './NavItem.module.css';

const DropdownMenu = forwardRef<HTMLDivElement, DropdownMenuProps>(
	function DropdownMenu(
		{
			data,
			depth,
			openIcon,
			closeIcon,
			shownChildren,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'dropdown-menu',
				`level-${depth}`,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		if (!shownChildren?.length) return null;

		return (
			<ErrorBoundary name='DropdownMenu'>
				<div
					ref={ref}
					className={classes}
					id={`dropdown-${data.id}`}
					{...otherProps}
				>
					<ul className={styles['dropdown-inner']}>
						{shownChildren.map((child) => {
							return (
								<NavItem
									key={child.data.id}
									openIcon={openIcon}
									closeIcon={closeIcon}
									{...child}
								/>
							);
						})}
					</ul>
				</div>
			</ErrorBoundary>
		);
	},
);

export default DropdownMenu;
