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

// TODO: Add support for tracking events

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
	variant?: keyof typeof LinkButtonStyleVariants;
	/**
	 * Takes an HTML element or React Element that renders out an icon and prepends it to the `children`.
	 */
	startIcon?: IconProps;
	/**
	 * Takes an HTML element or React Element that renders out an icon and appends it to the `children`.
	 */
	endIcon?: IconProps;
} & SVComponentWithChildren &
	React.ButtonHTMLAttributes<HTMLButtonElement>;

/**
 * The button component is used to trigger an action or event where the primary intention is not navigation.
 */
const Button = forwardRef<HTMLButtonElement, ButtonProps>(
	function Button(
		{
			children,
			className = '',
			size = 'medium',
			variant = 'primary',
			startIcon,
			endIcon,
			...props
		},
		ref,
	) {
		const variantClass = LinkButtonStyleVariants[variant];
		const sizeClass = LinkButtonSizes[size];
		const classes = getClasses({
			classes: [
				'btn',
				variantClass,
				sizeClass,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='Button'>
				<button
					ref={ref}
					className={classes}
					{...props}
				>
					{startIcon && (
						<Icon
							name={startIcon.name}
							appearance={startIcon.appearance}
							widthType='inherit'
						/>
					)}
					<span>{children}</span>
					{endIcon && (
						<Icon
							name={endIcon.name}
							appearance={endIcon.appearance}
							widthType='inherit'
						/>
					)}
				</button>
			</ErrorBoundary>
		);
	},
);

export default Button;
