import React, { forwardRef } from 'react';
import { IconName } from '@fortawesome/fontawesome-svg-core';
import { getClasses } from '../../lib/componentLib';
import Icon, { IconPrefixes, IconSizeOption } from '../Icon/Icon';
import Button, {
	LinkButtonStyleVariants,
	LinkButtonSizes,
} from '../Button';
import { SVComponent } from '../../types/shared';
import styles from './IconButton.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type IconButtonProps = {
	/**
	 * Sets the name of the icon as it appears in the Font Awesome library (https://fontawesome.com/icons/)
	 */
	iconName: IconName;
	/**
	 * Sets the aria-label attribute for the button
	 */
	label: string;
	/**
	 * Sets the weight or appearance of the icon
	 */
	iconAppearance?: keyof typeof IconPrefixes;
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
			iconName,
			label,
			iconAppearance = 'regular',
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
						name={iconName}
						appearance={iconAppearance}
						iconSize={iconSize}
					/>
				</Button>
			</ErrorBoundary>
		);
	},
);

export default IconButton;
