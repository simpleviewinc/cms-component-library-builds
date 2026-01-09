import React, { forwardRef, useEffect } from 'react';
import { faCirclePlus } from '@fortawesome/pro-solid-svg-icons';
import { faCircleMinus } from '@fortawesome/pro-regular-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { NavListType } from '../../types/navigation/NavigationType';
import NavItem, { NavItemIconType } from '../NavItem';
import { useDropdownToggle } from '../../hooks';
import styles from './MobileNavigation.module.css';

export type MobileNavigationProps = {
	/**
	 * A tree of nav items and their descendants. `items` are structured by the `useBuildNavTree` hook
	 */
	navLists: NavListType[];
	/**
	 * State variable which tells whether the site navigation is open or closed. When this changes to `false`, all dropdown menus are automatically closed.
	 */
	navOpen?: boolean;
	/**
	 * Option to use a custom "open" icon for the dropdown toggle
	 */
	openIcon?: NavItemIconType;
	/**
	 * Option to use a custom "close" icon for the dropdown toggle
	 */
	closeIcon?: NavItemIconType;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLElement>;

/**
 * The Mobile Navigation component renders a tree of navigation items for mobile and tablet navigations
 */
const MobileNavigation = forwardRef<HTMLElement, MobileNavigationProps>(
	function MobileNavigation(
		{
			navLists,
			navOpen = true,
			openIcon = {
				def: faCirclePlus,
				iconSize: 'lg',
			},
			closeIcon = {
				def: faCircleMinus,
				iconSize: 'lg',
			},
			className = '',
			...otherProps
		},
		ref,
	) {
		const {
			openDropdowns,
			handleToggleDropdown,
			setOpenDropdowns,
		} = useDropdownToggle(false);
		const classes = getClasses({
			classes: ['mobile-nav', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		useEffect(() => {
			if (!navOpen) setOpenDropdowns(null);
		}, [navOpen, setOpenDropdowns]);

		return (
			<ErrorBoundary name='MobileNavigation'>
				<nav
					ref={ref}
					className={classes}
					{...otherProps}
				>
					{navLists.map((list) => {
						const listClasses = getClasses({
							classes: [
								'nav-list',
								list.type || 'primary',
							],
							cssModules: [styles],
						});

						return (
							<ul
								key={list.id}
								className={listClasses}
							>
								{list.items.map((item) => {
									return (
										<NavItem
											key={item.data.id}
											openIcon={openIcon}
											closeIcon={closeIcon}
											openDropdowns={
												openDropdowns
											}
											toggleDropdownOpen={
												handleToggleDropdown
											}
											aria-label={`Toggle submenu: ${item.data.title}`}
											{...item}
										/>
									);
								})}
							</ul>
						);
					})}
				</nav>
			</ErrorBoundary>
		);
	},
);

export default MobileNavigation;
