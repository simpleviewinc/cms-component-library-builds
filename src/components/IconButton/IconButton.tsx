import React, { forwardRef } from 'react';
import { getClasses } from '../../lib/componentLib';
import Icon, { IconProps, IconSizeOption } from '../Icon/Icon';
import Button, {
	LinkButtonStyleVariants,
	LinkButtonSizes,
} from '../Button';
import { SVComponent } from '../../types/shared';
import styles from './IconButton.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type IconButtonProps = {
	/**
	 * The Font Awesome icon definition
	 */
	def: IconProps["def"];
	/**
	 * Sets the aria-label attribute for the button
	 */
	label: string;
	/**
	 * Sets the size of the icon
	 */
	iconSize?: IconSizeOption;
	/**
	 * Sets the visual style of the button; these variants are shared with the `Link` component.
	 *
	 * `inherit` - This variant will inherit all the styles of its parent.
	 */
	variant?: keyof typeof LinkButtonStyleVariants;
	/**
	 * Sets the visual size of the button.
	 */
	size?: keyof typeof LinkButtonSizes;
	/**
	 * Sets the `popovertarget` attribute for the button
	 */
	popovertarget?: string;
} & SVComponent &
	React.ButtonHTMLAttributes<HTMLButtonElement>;

/**
 * The IconButton component uses the Button and Icon components to create a custom icon button
 */
const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
	function IconButton(
		{
			def,
			label,
			iconSize = 'md',
			variant = 'primary',
			size = 'medium',
			className = '',
			...props
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['icon-button', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='Icon Button'>
				<Button
					ref={ref}
					className={classes}
					size={size}
					variant={variant}
					aria-label={label}
					{...props}
				>
					<Icon
						def={def}
						iconSize={iconSize}
					/>
				</Button>
			</ErrorBoundary>
		);
	},
);

export default IconButton;
