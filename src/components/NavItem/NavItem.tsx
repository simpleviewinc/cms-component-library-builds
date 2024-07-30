import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { useToggle } from '../../hooks';
import { NavTreeType } from '../../types/data-types';
import Icon, { IconProps } from '../Icon';
import Link from '../Link';
import styles from './NavItem.module.css';

export type NavItemType = NavTreeType & {
	/**
	 * Option to use a custom "open" icon for the dropdown toggle
	 */
	openIcon: IconProps;
	/**
	 * Option to use a custom "close" icon for the dropdown toggle
	 */
	closeIcon: IconProps;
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

const NavItemControl = ({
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
}: NavItemControlProps) => {
	const [dropdownOpen, toggleDropdownOpen] = useToggle();
	const classes = getClasses({
		classes: [
			'nav-item-control',
			`level-${depth}`,
			section,
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<div
			className={classes}
			{...otherProps}
		>
			<Link
				className={styles['nav-link']}
				to={{
					url: href,
					target,
				}}
				variant='inherit'
			>
				{data.title}
			</Link>

			{!!shownChildren?.length && (
				<button
					className={styles['dropdown-toggle']}
					aria-label={`${
						dropdownOpen ? 'close' : 'open'
					} submenu`}
					aria-haspopup='true'
					aria-expanded={dropdownOpen}
					aria-controls={`dropdown-${data.id}`}
					onClick={toggleDropdownOpen}
				>
					<Icon
						className={styles['open-icon']}
						{...openIcon}
						aria-hidden='true'
					/>
					<Icon
						className={styles['close-icon']}
						{...closeIcon}
						aria-hidden='true'
					/>
				</button>
			)}
		</div>
	);
};

const DropdownMenu = ({
	data,
	depth,
	openIcon,
	closeIcon,
	shownChildren = undefined,
	className = '',
}: DropdownMenuProps) => {
	if (!shownChildren?.length) return null;

	const classes = getClasses({
		classes: [
			'dropdown-menu',
			`level-${depth}`,
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<div
			className={classes}
			id={`dropdown-${data.id}`}
		>
			<ul className={styles['dropdown-inner']}>
				{shownChildren.map((child) => {
					return (
						<NavItemControl
							key={child.data.id}
							openIcon={openIcon}
							closeIcon={closeIcon}
							{...child}
						/>
					);
				})}
			</ul>
		</div>
	);
};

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
				section,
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
