import React, { forwardRef } from 'react';
import Icon, { IconProps } from '../Icon';
import { SVComponentWithChildren } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './Button.module.css';
import {
	LinkButtonStyleVariants,
	LinkButtonSizes,
} from '../../types/link-button';
import ErrorBoundary from '../ErrorBoundary';
import { IconSizeOption } from '../Icon/Icon';

// TODO: Add support for tracking events

type ButtonIconSizeMap = {
	[key in keyof typeof LinkButtonSizes]: IconSizeOption;
};

const buttonIconSizeMap: ButtonIconSizeMap = {
	small: 'sm',
	medium: 'sm',
	large: 'md',
	xlarge: 'md',
	xxlarge: 'lg',
};

export type ButtonProps = {
	/**
	 * Sets the visual size of the button.
	 */
	size?: keyof typeof LinkButtonSizes;
	/**
	 * Set the visual style of the button; these variants are shared with the `Link` component.
	 *
	 * `inherit` - This variant will inherit all the styles of its parent.
	 */
	variant?: keyof typeof LinkButtonStyleVariants | 'custom';
	/**
	 * Font Awesome icon to be used as the start icon.
	 */
	startIcon?: IconProps;
	/**
	 * Font Awesome icon to be used as the end icon.
	 */
	endIcon?: IconProps;
	/**
	 * Sets the button type.
	 */
	buttonType?: 'submit' | 'button' | 'reset';
	/**
	 * Sets the aria-label if there is no children content and only an icon in the button.
	 */
	label?: string;
	/**
	 * Sets the `popovertarget` attribute for the button
	 */
	popovertarget?: string;
} & SVComponentWithChildren &
	React.ButtonHTMLAttributes<HTMLButtonElement>;

/**
 * The button component is used to trigger an action or event where the primary intention is not navigation.
 *
 * The `startIcon` and `endIcon` properties accept a `name` and `appearance`, see [Font Awesome](https://fontawesome.com/v6/search) for all available icons.
 *
 * The following sampling of CSS variables can used to with the `custom` variant for custom styling:
 * - `--custom-btn-text-color` sets the color of the button text.
 * - `--custom-btn-bg-color` sets the color of the button background.
 * - `--custom-btn-font-size` sets the font size of the button text.
 * - `--custom-btn-inline-padding` and `--custom-block-padding` sets the button padding.
 *
 * See the `Custom Button` story for the full list of CSS variables.
 */
const Button = forwardRef<HTMLButtonElement, ButtonProps>(
	function Button(
		{
			children,
			className = '',
			size = 'medium',
			variant = 'primary',
			label,
			buttonType = 'button',
			startIcon,
			endIcon,
			...props
		},
		ref,
	) {
		const variantClass =
			variant === 'custom'
				? 'custom'
				: LinkButtonStyleVariants[variant];
		let linkColor = '';
		if (variant === 'linkGray') {
			linkColor = 'gray';
		}
		if (variant === 'linkWhite') {
			linkColor = 'white';
		}

		const isIconOnlyButton =
			children === undefined ? 'icon-btn' : '';
		const sizeClass = LinkButtonSizes[size];
		const classes = getClasses({
			classes: [
				'btn',
				variantClass,
				linkColor,
				isIconOnlyButton,
				sizeClass,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});
		const startIconSize: IconSizeOption = (() => {
			if (startIcon?.iconSize) return startIcon.iconSize;
			return buttonIconSizeMap?.[size] || 'md';
		})();
		const endIconSize: IconSizeOption = (() => {
			if (endIcon?.iconSize) return endIcon.iconSize;
			return buttonIconSizeMap?.[size] || 'md';
		})();

		return (
			<ErrorBoundary name='Button'>
				<button
					ref={ref}
					className={classes}
					type={buttonType}
					aria-label={label && label}
					{...props}
				>
					{startIcon && (
						<Icon
							className={`${styles.icon} ${styles['start-icon']}`}
							name={startIcon.name}
							appearance={startIcon.appearance}
							widthType={
								children !== undefined
									? 'inherit'
									: 'fixed'
							}
							iconSize={startIconSize}
						/>
					)}
					{children && <span>{children}</span>}
					{endIcon && (
						<Icon
							className={`${styles.icon} ${styles['end-icon']}`}
							name={endIcon.name}
							appearance={endIcon.appearance}
							widthType={
								children !== undefined
									? 'inherit'
									: 'fixed'
							}
							iconSize={endIconSize}
						/>
					)}
				</button>
			</ErrorBoundary>
		);
	},
);

export default Button;
