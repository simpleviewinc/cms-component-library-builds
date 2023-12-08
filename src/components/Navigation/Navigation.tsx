import React, { forwardRef, useMemo } from 'react';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithChildren } from '../../types/shared';
import styles from './Navigation.module.css';

export enum NavigationVariants {
	dropDownNav = 'drop-down',
	threeColumn = 'three-col',
	simple = 'simple',
	combo = 'combo',
}

export type NavigationProps = {
	/**
	 * Sets the nav type to display.
	 */
	type: NavigationVariants;
	/**
	 * An array of navigation items.
	 */
	// items: NavItems[]; need to define the type/interface stucture
	/**
	 * Show or hide a secondary nav.
	 */
	showSecondaryNav: boolean;
	/**
	 * Pass in the NavLogo component
	 */
	logo?: React.ReactNode;
} & SVComponentWithChildren &
	React.HTMLAttributes<HTMLDivElement>;

const Navigation = forwardRef<HTMLDivElement, NavigationProps>(
	function Navigation(
		{
			type = NavigationVariants.dropDownNav,
			logo,
			showSecondaryNav = true,
			children,
			className = '',
			...args
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'navigation',
				type,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		const resolveNavType = useMemo(() => {
			switch (type) {
				case NavigationVariants.dropDownNav:
					return (
						<div className={styles['nav-wrapper']}>
							<div
								id='primary-nav-dropdown'
								style={
									children
										? {
												display: 'flex',
												justifyContent:
													'space-between',
										  }
										: {
												display: '',
												justifyContent: '',
										  }
								}
							>
								Drop Down Nav Component{' '}
								{/* placeholder for actual drop down nav component */}
								<span>
									{children}{' '}
									{/* this may need to move elsewhere, but is to make room for CTA button, social media, etc */}
								</span>
							</div>
							{showSecondaryNav && (
								<div id='secondary-nav-dropdown'>
									SecondaryNav
								</div>
							)}
						</div>
					);
				case NavigationVariants.threeColumn:
					return (
						<div>Three Column Nav Component</div> // placeholder for actual three column nav component
					);
				case NavigationVariants.simple:
					return (
						<div>Simple Nav Component</div> // placeholder for actual simple nav component
					);
				case NavigationVariants.combo:
					return (
						<div>Combo Nav Component</div> // placeholder for actual combo nav component
					);
				default:
					return <div>{/** No type found for item */}</div>;
			}
		}, [type, showSecondaryNav, children]);

		return (
			<ErrorBoundary name='Navigation'>
				<nav
					className={classes}
					ref={ref}
					{...args}
				>
					{!!logo && logo}
					{resolveNavType}
				</nav>
			</ErrorBoundary>
		);
	},
);
export default Navigation;
