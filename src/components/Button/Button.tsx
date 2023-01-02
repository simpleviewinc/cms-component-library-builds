import React, { forwardRef } from 'react';

import { SVComponentWithChildren } from '../types/shared';
import { getClasses } from '../utils/componentLib';
import styles from './Button.module.css';

// TODO: Add support for tracking events

export enum LinkButtonStyleVariants {
	primary = 'btn-primary',
  secondary = 'btn-secondary',
  tertiary = 'btn-tertiary',
  link = 'btn-link',
  inherit = 'btn-inherit',
}

export enum LinkButtonSizes {
	small = 'btn-small',
	medium = 'btn-medium',
	large = 'btn-large',
}

export type ButtonProps = {
	/**
	 * Sets the visual size of the button.
	 */
  size?: keyof typeof LinkButtonSizes,
  /**
   * Set the visual style of the button; these variants are shared with the `Link` component.
   *
   * `inherit` - This variant will inherit all the styles of its parent.
   */
  variant?: keyof typeof LinkButtonStyleVariants,
  /**
   * Takes an HTML element or React Element that renders out an icon and prepends it to the `children`.
   */
  startIcon?: React.ReactElement,
  /**
   * Takes an HTML element or React Element that renders out an icon and appends it to the `children`.
   */
  endIcon?: React.ReactElement,
  /**
   * The type of button to render.
   */
  type?: 'button' | 'submit' | 'reset',
} & SVComponentWithChildren & React.ButtonHTMLAttributes<HTMLButtonElement>;

/**
 * The button component is used to trigger an action or event where the primary intention is not navigation.
 */
const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button({
	children,
	className = '',
	size = 'medium',
	variant = 'primary',
	startIcon,
	endIcon,
	type = 'button',
	...props
}, ref) {
	const variantClass = LinkButtonStyleVariants[variant];
	const sizeClass = LinkButtonSizes[size];
	const classes = getClasses({ classes: ['btn', variantClass, sizeClass, ...className.trim().split(' ')], cssModules: [styles] });

	return (
		<button ref={ref} className={classes} type={type} {...props}>
			{startIcon}
			<span>{children}</span>
			{endIcon}
		</button>
	);
});

export default Button;
