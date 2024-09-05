import React, { forwardRef, useEffect } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { NavTreeType } from '../../types/navigation/NavigationType';
import NavItem, { NavItemIconType } from '../NavItem';
import useDropdownToggle from '../../hooks/useDropdownToggle';
import styles from './ComboNavigation.module.css';

export type ComboNavigationProps = {
	/**
	 * A tree of nav items and their descendants. `items` are structured by the `useBuildNavTree` hook
	 */
	navLists: {
		id: string;
		items: NavTreeType[];
		type?: 'primary' | 'secondary';
	}[];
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
 * The Combo Navigation component provides a tree of navigation items for a desktop navigation. The tree can go up to 4 levels deep.
 */
const ComboNavigation = forwardRef<HTMLElement, ComboNavigationProps>(
	function ComboNavigation(
		{
			navLists,
			openIcon = {
				name: 'circle-plus',
				appearance: 'solid',
				iconSize: 'lg',
			},
			closeIcon = {
				name: 'circle-minus',
				appearance: 'regular',
				iconSize: 'lg',
			},
			navOpen = true,
			className = '',
			...otherProps
		},
		ref,
	) {
		const {
			openDropdowns,
			handleToggleDropdown,
			setOpenDropdowns,
		} = useDropdownToggle();
		const classes = getClasses({
			classes: ['combo-nav', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		useEffect(() => {
			if (!navOpen) setOpenDropdowns(null);
		}, [navOpen, setOpenDropdowns]);

		return (
			<ErrorBoundary name='ComboNavigation'>
				<nav
					ref={ref}
					className={classes}
					{...otherProps}
				>
					<div className={styles['combo-nav-inner']}>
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
												{...item}
											/>
										);
									})}
								</ul>
							);
						})}
					</div>
				</nav>
			</ErrorBoundary>
		);
	},
);

export default ComboNavigation;
