import React, { forwardRef, useMemo, useEffect, useState } from 'react';
import { getClasses } from '../../lib/componentLib';
import Image, { ImageProps } from '../Image';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithChildren } from '../../types/shared';
import styles from './Navigation.module.css';
import Link from '../Link';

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
	 * The image used for the logo.
	 */
	logo?: ImageProps;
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
		const [isMobile, setIsMobile] = useState<boolean>(false);
		const mobileLogoMaxWidth = '100px';

		// a resize listener for handling whether or not we are currently in mobile
		useEffect(() => {
			const handleWindowResize = () => {
				if (window.innerWidth < 1024) {
					setIsMobile(true);
				} else {
					setIsMobile(false);
				}
			};
			window.addEventListener('resize', handleWindowResize);

			return () => {
				window.removeEventListener(
					'resize',
					handleWindowResize,
				);
			};
		}, [setIsMobile]);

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
					{logo && (
						<div className={`${styles['logo-container']}`}>
							<Link
								to={{ url: '/' }}
								ariaLabel='Go to homepage'
							>
								<Image
									style={
										isMobile
											? {
													maxWidth: `${mobileLogoMaxWidth}`,
											  }
											: { maxWidth: '' }
									}
									defaultSource={{
										imageUrl:
											logo.defaultSource.imageUrl,
									}}
								/>{' '}
								{/* placeholder for logo component */}
							</Link>
						</div>
					)}
					{resolveNavType}
				</nav>
			</ErrorBoundary>
		);
	},
);
export default Navigation;
