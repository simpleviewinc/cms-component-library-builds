import React, { useRef, useEffect } from 'react';
import { IconName } from '@fortawesome/fontawesome-svg-core';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { NavTreeType } from '../../types/navigation/NavigationType';
import Link from '../Link';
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
	 * IDs of the open dropdowns, if there are any
	 */
	openDropdowns?: string[] | null;
	/**
	 * Function to toggle the open dropdowns
	 */
	toggleDropdownOpen?: (ids: string[], depth: number) => void;
	/**
	 * Function to manually set the open dropdowns. This is required if `revealDropdownsOnHover` is `true`
	 */
	setOpenDropdowns?: React.Dispatch<
		React.SetStateAction<string[] | null>
	>;
	/**
	 * Option to use height transitions when revealing dropdown menus
	 */
	useDropdownHeightTransitions?: boolean;
	/**
	 * Option to use a custom "open" icon for the dropdown toggle buttons
	 */
	openIcon?: NavItemIconType;
	/**
	 * Option to use a custom "close" icon for the dropdown toggle buttons
	 */
	closeIcon?: NavItemIconType;
	/**
	 * Option to hide dropdown toggle buttons
	 */
	hideDropdownToggles?: boolean;
	/**
	 * Option to use dropdown indicators instead of dropdown toggle buttons, the difference being that indicators are not button elements and are not clickable
	 */
	useDropdownIndicators?: boolean;
	/**
	 * Option to set the dropdown indicator icons
	 */
	dropdownIndicatorIcon?: NavItemIconType;
	/**
	 * Option to make dropdowns appear on hover
	 */
	revealDropdownsOnHover?: boolean;
	/**
	 * Option to make dropdowns of depth 2 or greater appear to the left instead of the right if `revealDropdownsOnHover` is `true`
	 */
	positionDropdownsLeft?: boolean;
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
	setOpenDropdowns = () => {},
	useDropdownHeightTransitions = true,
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
	hideDropdownToggles = false,
	useDropdownIndicators = false,
	dropdownIndicatorIcon = {
		name: 'angle-right',
		appearance: 'solid',
		iconSize: 'sm',
	},
	revealDropdownsOnHover = false,
	positionDropdownsLeft = false,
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
		],
		cssModules: [styles],
	});
	const navLinkClasses = getClasses({
		classes: ['nav-link', `level-${depth}`],
		cssModules: [styles],
	});
	const dropdownMenuClasses = getClasses({
		classes: [
			'dropdown-menu',
			!useDropdownHeightTransitions ? 'no-height-transition' : '',
			!useDropdownHeightTransitions && dropdownOpen ? 'open' : '',
			revealDropdownsOnHover && positionDropdownsLeft
				? 'position-left'
				: '',
			`level-${depth}`,
		],
		cssModules: [styles],
	});
	const dropdownInnerClasses = getClasses({
		classes: ['dropdown-inner', `level-${depth}`],
		cssModules: [styles],
	});
	const dropdownToggleClasses = getClasses({
		classes: ['dropdown-toggle', dropdownOpen ? 'active' : ''],
		cssModules: [styles],
	});
	const dropdownIndicatorClasses = getClasses({
		classes: ['dropdown-indicator', dropdownOpen ? 'active' : ''],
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

	function handleToggleClick() {
		const ids =
			actualDepth === 1 && dropdownOpen
				? thisAndAllDescendantIDs
				: [data.id];

		toggleDropdownOpen(ids, actualDepth);
	}

	function handleNavItemHover() {
		if (!revealDropdownsOnHover) return;

		toggleDropdownOpen([data.id], actualDepth);
	}

	function handleNavLinkFocus() {
		if (dropdownOpen || !revealDropdownsOnHover) return;

		if (actualDepth === 1) setOpenDropdowns([data.id]);
		else {
			setOpenDropdowns((cur) => {
				if (cur === null) return [data.id];
				return [...cur, data.id];
			});
		}
	}

	function handleNavLinkKeydown(event: React.KeyboardEvent) {
		if (event.key === 'Escape' && dropdownOpen) {
			event.preventDefault();
			toggleDropdownOpen(
				actualDepth === 1 ? thisAndAllDescendantIDs : [data.id],
				actualDepth,
			);
		}
	}

	/*
		dropdown height transitions
		have to handle these in an effect so that dropdown heights are continuously adjusted as nested dropdowns are opened
	*/
	useEffect(() => {
		const dropdown = dropdownRef?.current;
		const dropdownInner = dropdownInnerRef?.current;

		if (
			!dropdown ||
			!dropdownInner ||
			!useDropdownHeightTransitions
		)
			return () => {};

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
	}, [dropdownOpen, useDropdownHeightTransitions]);

	return (
		<ErrorBoundary name='NavItem'>
			<li
				className={classes}
				data-level={depth}
				data-lazy-loaded={isLazyLoaded}
				data-is-shown={isShown}
				onMouseEnter={handleNavItemHover}
				onMouseLeave={handleNavItemHover}
				{...otherProps}
			>
				<div className={navItemControlClasses}>
					<Link
						className={navLinkClasses}
						to={{
							url: href,
							target,
						}}
						onFocus={handleNavLinkFocus}
						onKeyDown={handleNavLinkKeydown}
					>
						{data.title}
					</Link>

					{!!shownChildren?.length &&
					useDropdownIndicators ? (
						<span
							className={dropdownIndicatorClasses}
							aria-hidden='true'
						>
							<Icon
								{...dropdownIndicatorIcon}
								widthType='inherit'
							/>
						</span>
					) : (
						!!shownChildren?.length &&
						!hideDropdownToggles && (
							<button
								className={dropdownToggleClasses}
								aria-label={`${
									dropdownOpen ? 'close' : 'open'
								} submenu`}
								aria-haspopup='true'
								aria-expanded={dropdownOpen}
								aria-controls={`dropdown-${data.id}`}
								onClick={handleToggleClick}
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
						)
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
										setOpenDropdowns={
											setOpenDropdowns
										}
										useDropdownHeightTransitions={
											useDropdownHeightTransitions
										}
										hideDropdownToggles={
											hideDropdownToggles
										}
										useDropdownIndicators={
											useDropdownIndicators
										}
										dropdownIndicatorIcon={
											dropdownIndicatorIcon
										}
										revealDropdownsOnHover={
											revealDropdownsOnHover
										}
										positionDropdownsLeft={
											positionDropdownsLeft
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
