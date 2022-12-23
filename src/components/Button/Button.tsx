import React, { forwardRef } from 'react';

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
	 * The content of the button.
	 */
	children: React.ReactNode,
	/**
	 * The class name(s) to apply to the button.
	 */
	className?: string,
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
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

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
	...props
}, ref) {
	const variantClass = LinkButtonStyleVariants[variant];
	const sizeClass = LinkButtonSizes[size];
	const classes = [
		// Human-readable and user-defined class names
		className,
		'btn',
		variantClass,
		sizeClass,
		// CSS Module class names
		styles.btn,
		styles[variantClass],
		styles[sizeClass],
		...(className.trim().split(' ').map((c) => styles[c]).filter((c) => c !== undefined)),
	].join(' ').trim();

	return (
		<button ref={ref} className={classes} type="button" {...props}>
			{startIcon}
			<span>{children}</span>
			{endIcon}
		</button>
	);
});

export default Button;
