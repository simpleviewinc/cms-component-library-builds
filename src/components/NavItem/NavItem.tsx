import React, { useRef, useEffect } from 'react';
import { IconName } from '@fortawesome/fontawesome-svg-core';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { NavTreeType } from '../../types/navigation/NavigationType';
import { WrapLink } from '../Link';
import Icon, { IconProps } from '../Icon';
import styles from './NavItem.module.css';

export type NavItemIconType = {
	name: IconName;
	appearance?: IconProps['appearance'];
	iconSize?: IconProps['iconSize'];
	customSize?: IconProps['customSize'];
};

export type NavItemType = NavTreeType & {
	/**
	 * ID of the open dropdowns, if there are any
	 */
	openDropdowns?: string[] | null;
	/**
	 * Function to toggle the open dropdown
	 */
	toggleDropdownOpen?: (ids: string[], depth: number) => void;
	/**
	 * Option to use a custom "open" icon for the dropdown toggle
	 */
	openIcon?: NavItemIconType;
	/**
	 * Option to use a custom "close" icon for the dropdown toggle
	 */
	closeIcon?: NavItemIconType;
};

export type NavItemProps = NavItemType &
	SVComponent &
	React.HtmlHTMLAttributes<HTMLLIElement>;

export type NavItemControlProps = NavItemType &
	SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

export type DropdownMenuProps = Omit<NavItemType, 'href' | 'section'> &
	SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The Nav Item component renders list items for various site navigations.
 */
const NavItem = ({
	data,
	depth,
	href,
	section,
	openDropdowns = null,
	toggleDropdownOpen = () => {},
	openIcon = {
		name: 'plus-circle',
		appearance: 'solid',
		iconSize: 'md',
	},
	closeIcon = {
		name: 'minus-circle',
		appearance: 'regular',
		iconSize: 'md',
	},
	target = undefined,
	shownChildren = undefined,
	isLazyLoaded = false,
	isShown = true,
	className = '',
	...otherProps
}: NavItemProps) => {
	const thisAndAllDescendantIDs = (() => {
		const returnArray: string[] = [data.id];

		if (!shownChildren) return returnArray;

		let children = shownChildren;

		while (children.length) {
			const currentChildren = children;

			currentChildren.forEach((child) =>
				returnArray.push(child?.data.id),
			);

			children = (() => {
				const c: NavTreeType[] = [];

				currentChildren.forEach((child) => {
					if (child.shownChildren)
						c.push(...child.shownChildren);
				});

				return c;
			})();
		}

		return returnArray.filter((item) => item);
	})();
	const dropdownOpen = openDropdowns?.some((dd) => dd === data.id);
	const actualDepth = depth ?? 1;
	const dropdownRef = useRef<HTMLDivElement | null>(null);
	const dropdownInnerRef = useRef<HTMLUListElement | null>(null);
	const classes = getClasses({
		classes: [
			'nav-item',
			`level-${depth}`,
			section || '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});
	const navItemControlClasses = getClasses({
		classes: [
			'nav-item-control',
			`level-${depth}`,
			section || '',
			dropdownOpen ? 'dropdown-open' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});
	const navLinkClasses = getClasses({
		classes: [
			'nav-link',
			`level-${depth}`,
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});
	const dropdownMenuClasses = getClasses({
		classes: [
			'dropdown-menu',
			`level-${depth}`,
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});
	const dropdownInnerClasses = getClasses({
		classes: [
			'dropdown-inner',
			`level-${depth}`,
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});
	const dropdownToggleClasses = getClasses({
		classes: [
			'dropdown-toggle',
			dropdownOpen ? 'active' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	function handleToggleKeydown(event: React.KeyboardEvent) {
		if (
			(event.key === 'ArrowUp' || event.key === 'Escape') &&
			dropdownOpen
		) {
			event.preventDefault();
			toggleDropdownOpen(
				actualDepth === 1 ? thisAndAllDescendantIDs : [data.id],
				actualDepth,
			);
		}

		if (event.key === 'ArrowDown' && !dropdownOpen) {
			event.preventDefault();
			toggleDropdownOpen([data.id], actualDepth);
		}
	}

	/*
		dropdown height transitions
		have to handle these in an effect so that dropdown heights are continuously adjusted as nested dropdowns are opened
	*/
	useEffect(() => {
		const dropdown = dropdownRef?.current;
		const dropdownInner = dropdownInnerRef?.current;

		if (!dropdown || !dropdownInner) return () => {};

		function handleDropdownTransitionEnd() {
			if (!dropdown || !dropdownOpen) return;

			dropdown.classList.add(styles.opened);
			dropdown.style.height = '';
		}

		dropdown?.addEventListener(
			'transitionend',
			handleDropdownTransitionEnd,
		);

		if (dropdownOpen) {
			dropdown.style.height = `${dropdownInner?.offsetHeight}px`;
			dropdown.classList.add(styles.open, 'open');
		} else {
			dropdown.style.height = `${dropdown.offsetHeight}px`;
			dropdown.classList.remove(styles.opened, 'opened');

			setTimeout(() => {
				dropdown.style.height = '';
				dropdown.classList.remove(styles.open, 'open');
			}, 50);
		}

		return () => {
			dropdown?.removeEventListener(
				'transitionend',
				handleDropdownTransitionEnd,
			);
		};
	}, [dropdownOpen]);

	return (
		<ErrorBoundary name='NavItem'>
			<li
				className={classes}
				data-level={depth}
				data-lazy-loaded={isLazyLoaded}
				data-is-shown={isShown}
				{...otherProps}
			>
				<div className={navItemControlClasses}>
					<WrapLink
						className={navLinkClasses}
						link={
							href
								? {
										url: href,
										target,
								  }
								: null
						}
					>
						{data.title}
					</WrapLink>

					{!!shownChildren?.length && (
						<button
							className={dropdownToggleClasses}
							aria-label={`${
								dropdownOpen ? 'close' : 'open'
							} submenu`}
							aria-haspopup='true'
							aria-expanded={dropdownOpen}
							aria-controls={`dropdown-${data.id}`}
							onClick={() =>
								toggleDropdownOpen(
									actualDepth === 1 && dropdownOpen
										? thisAndAllDescendantIDs
										: [data.id],
									actualDepth,
								)
							}
							onKeyDown={handleToggleKeydown}
						>
							<Icon
								className={`${styles['open-icon']} open-icon`}
								{...openIcon}
								widthType='inherit'
								aria-hidden='true'
							/>
							<Icon
								className={`${styles['close-icon']} close-icon`}
								{...closeIcon}
								widthType='inherit'
								aria-hidden='true'
							/>
						</button>
					)}
				</div>

				{!!shownChildren?.length && (
					<div
						ref={dropdownRef}
						className={dropdownMenuClasses}
						id={`dropdown-${data.id}`}
						data-level={depth}
					>
						<ul
							ref={dropdownInnerRef}
							className={dropdownInnerClasses}
						>
							{shownChildren.map((child) => {
								return (
									<NavItem
										key={child.data.id}
										openIcon={openIcon}
										closeIcon={closeIcon}
										openDropdowns={openDropdowns}
										toggleDropdownOpen={
											toggleDropdownOpen
										}
										{...child}
									/>
								);
							})}
						</ul>
					</div>
				)}
			</li>
		</ErrorBoundary>
	);
};

export default NavItem;
