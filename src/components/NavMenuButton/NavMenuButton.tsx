import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Icon from '../Icon';
import styles from './NavMenuButton.module.css';

export type NavMenuButtonProps = {
	/**
	 * State variable which determines whether the menu is open
	 */
	menuOpen: boolean;
	/**
	 * State-setting function for the `menuOpen` state variable
	 */
	setMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
	/**
	 * A custom icon for when the `menuOpen` state is `false`
	 */
	openIcon?: React.ReactNode;
	/**
	 * A custom icon for when the `menuOpen` state is `true`
	 */
	closeIcon?: React.ReactNode;
	/**
	 * Option to show or hide the "Menu" text
	 */
	hideMenuText?: boolean;
	/**
	 * Aria label attribute for screen readers
	 */
	'aria-label'?: string;
} & SVComponent &
	React.ButtonHTMLAttributes<HTMLButtonElement>;

/**
 * The nav menu button is used primarily to open and close the site's main takeover navigation.
 */
const NavMenuButton = forwardRef<HTMLButtonElement, NavMenuButtonProps>(
	function NavMenuButton(
		{
			menuOpen,
			setMenuOpen,
			openIcon = (
				<svg
					width='36'
					height='14'
					viewBox='0 0 36 14'
					fill='none'
					xmlns='http://www.w3.org/2000/svg'
				>
					<circle
						cx='25.835'
						cy='7'
						r='5'
						stroke='white'
						strokeWidth='2'
					/>
					<path
						d='M1.83496 1H17.835'
						stroke='white'
						strokeWidth='2'
						strokeLinecap='round'
					/>
					<path
						d='M1.83496 7H14.835'
						stroke='white'
						strokeWidth='2'
						strokeLinecap='round'
					/>
					<path
						d='M1.83496 13H17.835'
						stroke='white'
						strokeWidth='2'
						strokeLinecap='round'
					/>
					<path
						d='M29.835 10L34.1651 12.5'
						stroke='white'
						strokeWidth='2'
						strokeLinecap='round'
					/>
				</svg>
			),
			closeIcon = <Icon name='xmark-large' />,
			hideMenuText = false,
			className = '',
			'aria-label': ariaLabel = 'toggle navigation menu',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'nav-menu-button',
				menuOpen ? 'active' : '',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		function handleMenuToggle() {
			setMenuOpen((cur) => !cur);
		}

		return (
			<ErrorBoundary name='NavMenuButton'>
				<button
					ref={ref}
					className={classes}
					type='button'
					aria-label={ariaLabel}
					aria-haspopup='true'
					aria-expanded={menuOpen}
					onClick={handleMenuToggle}
					{...otherProps}
				>
					<span
						className={styles['close-icon']}
						aria-hidden='true'
					>
						{closeIcon}
					</span>
					<span
						className={styles['open-icon']}
						aria-hidden='true'
					>
						{openIcon}
					</span>
					{!hideMenuText && (
						<span className={styles['menu-text']}>
							Menu
						</span>
					)}
				</button>
			</ErrorBoundary>
		);
	},
);

export default NavMenuButton;
