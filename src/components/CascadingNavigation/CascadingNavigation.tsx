import React, { forwardRef, useEffect } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { NavListType } from '../../types/navigation/NavigationType';
import { useDropdownToggle } from '../../hooks';
import NavItem from '../NavItem';
import styles from './CascadingNavigation.module.css';

export type CascadingNavigationProps = {
	/**
	 * An object with nav items and their descendants. `items` are structured by the `useBuildNavTree` hook
	 */
	navList: NavListType;
	/**
	 * If this is set to `true`, the final three nav items' dropdown menus at depth 2 or greater will be positioned left instead of right. This will have no effect if there are only three or fewer nav items.
	 */
	positionRightmostDropdownsOnLeft?: boolean;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLElement>;

/**
 * The Cascading Navigation component provides a tree of navigation items with dropdown menus that appear on hover
 */
const CascadingNavigation = forwardRef<
	HTMLElement,
	CascadingNavigationProps
>(function CascadingNavigation(
	{
		navList,
		positionRightmostDropdownsOnLeft = true,
		className = '',
		...otherProps
	},
	ref,
) {
	const navID = `cascading-nav-${navList.id}`;
	const { openDropdowns, handleToggleDropdown, setOpenDropdowns } =
		useDropdownToggle();
	const classes = getClasses({
		classes: [
			'cascading-nav',
			navList.type || 'primary',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	/*
		Check if the navigation has focus
		If it no longer does, close all dropdowns
	*/
	useEffect(() => {
		function handleNavUnfocus(event: FocusEvent) {
			const target = event.target as HTMLElement;

			if (!target.closest(`#${navID}`)) setOpenDropdowns(null);
		}

		function handleDocumentUnfocus() {
			setTimeout(() => {
				if (!document.hasFocus()) setOpenDropdowns(null);
			}, 1000);
		}

		document.addEventListener('focusin', handleNavUnfocus);
		document.addEventListener('focusout', handleDocumentUnfocus);

		return () => {
			document.removeEventListener('focusin', handleNavUnfocus);
			document.removeEventListener(
				'focusout',
				handleDocumentUnfocus,
			);
		};
	}, [navID, setOpenDropdowns]);

	return (
		<ErrorBoundary name='CascadingNavigation'>
			<nav
				ref={ref}
				id={navID}
				className={classes}
				{...otherProps}
			>
				<ul className={`${styles['nav-list']} nav-list`}>
					{navList.items.map((item, index) => {
						const positionLeft =
							positionRightmostDropdownsOnLeft &&
							navList.items.length > 3 &&
							navList.items.length - index <= 3;

						return (
							<NavItem
								key={item.data.id}
								openDropdowns={openDropdowns}
								toggleDropdownOpen={
									handleToggleDropdown
								}
								setOpenDropdowns={setOpenDropdowns}
								useDropdownHeightTransitions={false}
								openIcon={{
									name: 'angle-down',
									appearance: 'solid',
									iconSize: 'md',
								}}
								closeIcon={{
									name: 'angle-up',
									appearance: 'solid',
									iconSize: 'md',
								}}
								openIconInsideDropdownMenus={{
									name: 'angle-right',
									appearance: 'solid',
									iconSize: 'sm',
								}}
								closeIconInsideDropdownMenus={{
									name: 'angle-right',
									appearance: 'solid',
									iconSize: 'sm',
								}}
								revealDropdownsOnHover
								positionDropdownsLeft={positionLeft}
								{...item}
							/>
						);
					})}
				</ul>
			</nav>
		</ErrorBoundary>
	);
});

export default CascadingNavigation;
