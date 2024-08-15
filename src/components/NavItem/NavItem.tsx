/* eslint-disable import/no-cycle */
import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import { NavItemProps } from './nav-item-types';
import NavItemControl from './NavItemControl';
import DropdownMenu from './DropdownMenu';
import styles from './NavItem.module.css';

/**
 * The Nav Item component renders list items for various site navigations
 */
const NavItem = forwardRef<HTMLLIElement, NavItemProps>(
	function NavItem(
		{
			data,
			depth,
			href,
			section,
			openIcon,
			closeIcon,
			target = undefined,
			shownChildren = undefined,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'nav-item',
				`level-${depth}`,
				section || '',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='NavItem'>
				<li
					ref={ref}
					className={classes}
					data-level={depth}
					{...otherProps}
				>
					<NavItemControl
						data={data}
						depth={depth}
						href={href}
						section={section}
						openIcon={openIcon}
						closeIcon={closeIcon}
						target={target}
						shownChildren={shownChildren}
					/>

					{!!shownChildren?.length && (
						<DropdownMenu
							data={data}
							depth={depth}
							openIcon={openIcon}
							closeIcon={closeIcon}
							shownChildren={shownChildren}
						/>
					)}
				</li>
			</ErrorBoundary>
		);
	},
);

export default NavItem;
