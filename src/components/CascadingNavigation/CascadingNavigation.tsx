import React, { forwardRef, useRef, useEffect } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { NavListType } from '../../types/navigation/NavigationType';
import { useDropdownToggle } from '../../hooks';
import NavItem from '../NavItem';
import styles from './CascadingNavigation.module.css';

export type CascadingNavigationProps = {
	navList: NavListType;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLElement>;

/**
 * The Cascading Navigation component provides a tree of navigation items with dropdown menus that appear on hover
 */
const CascadingNavigation = forwardRef<
	HTMLElement,
	CascadingNavigationProps
>(function CascadingNavigation(
	{ navList, className = '', ...otherProps },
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
					{navList.items.map((item) => {
						return (
							<NavItem
								key={item.data.id}
								hideDropdownToggles
								openDropdowns={openDropdowns}
								toggleDropdownOpen={
									handleToggleDropdown
								}
								setOpenDropdowns={setOpenDropdowns}
								useDropdownIndicators
								useDropdownHeightTransitions={false}
								revealDropdownsOnHover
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
