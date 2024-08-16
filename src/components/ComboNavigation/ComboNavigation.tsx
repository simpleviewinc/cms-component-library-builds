import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { NavTreeType } from '../../types/navigation/NavigationType';
import NavItem from '../NavItem';
import { IconProps } from '../Icon';
import styles from './ComboNavigation.module.css';

export type ComboNavigationProps = {
	/**
	 * A tree of nav items and their children
	 */
	navItems: NavTreeType[];
	/**
	 * Option to use a custom "open" icon for the dropdown toggle
	 */
	openIcon?: IconProps;
	/**
	 * Option to use a custom "close" icon for the dropdown toggle
	 */
	closeIcon?: IconProps;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLElement>;

/**
 * The Combo Navigation component provides a tree of navigation items for a desktop navigation. The tree can go up to 4 levels deep.
 */
const ComboNavigation = forwardRef<HTMLElement, ComboNavigationProps>(
	function ComboNavigation(
		{
			navItems,
			openIcon = {
				name: 'circle-plus',
				appearance: 'solid',
				iconSize: 'lg',
				widthType: 'inherit',
			},
			closeIcon = {
				name: 'circle-minus',
				appearance: 'regular',
				iconSize: 'lg',
				widthType: 'inherit',
			},
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['combo-nav', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='ComboNavigation'>
				<nav
					ref={ref}
					className={classes}
					{...otherProps}
				>
					<ul className={styles['nav-list']}>
						{navItems.map((item) => {
							return (
								<NavItem
									key={item.data.id}
									openIcon={openIcon}
									closeIcon={closeIcon}
									{...item}
								/>
							);
						})}
					</ul>
				</nav>
			</ErrorBoundary>
		);
	},
);

export default ComboNavigation;
