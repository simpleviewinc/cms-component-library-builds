import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { NavListType } from '../../types/navigation/NavigationType';
import { useDropdownToggle } from '../../hooks';
import NavItem from '../NavItem';
import styles from './CascadingNavigation.module.css';

export type CascadingNavigationProps = {
	navLists: NavListType[];
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLElement>;

/**
 * The Cascading Navigation component provides a tree of navigation items with dropdown menus that appear on hover
 */
const CascadingNavigation = forwardRef<
	HTMLElement,
	CascadingNavigationProps
>(function CascadingNavigation(
	{ navLists, className = '', ...otherProps },
	ref,
) {
	const { openDropdowns, handleToggleDropdown } = useDropdownToggle();
	const classes = getClasses({
		classes: ['cascading-nav', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='CascadingNavigation'>
			<nav
				ref={ref}
				className={classes}
				{...otherProps}
			>
				{navLists.map((list) => {
					const listClasses = getClasses({
						classes: ['nav-list', list.type || 'primary'],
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
										hideDropdownToggles
										openDropdowns={openDropdowns}
										toggleDropdownOpen={
											handleToggleDropdown
										}
										useDropdownIndicators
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
});

export default CascadingNavigation;
