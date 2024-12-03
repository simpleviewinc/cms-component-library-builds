import React, { forwardRef } from 'react';
import { getClasses } from '../../lib/componentLib';
import Button, { ButtonProps } from '../Button';
import styles from './ExitButton.module.css';
import { IconProps } from '../Icon';

export type ExitButtonProps = Omit<
	ButtonProps,
	| 'size'
	| 'variant'
	| 'startIcon'
	| 'endIcon'
	| 'children'
	| 'buttonType'
> & {
	/**
	 * The icon to be displayed on the button, should be an object with required `name`
	 * and optional `appearance` properties.
	 */
	icon?: {
		name: IconProps['name'];
		appearance?: IconProps['appearance'];
	};
};

/**
 * The ExitButton component is a re-styled Button component with an `xmark` icon.
 *
 * CSS Custom Properties (Also see the `Button` component for additional CSS variables):
 * - `--exit-button-bg-color`: sets the background color of the button.
 * - `--exit-button-bg-color-disabled`: sets the background color of the button in disabled state.
 * - `--exit-button-bg-color-hover`: sets the background color of the button in hover state.
 * - `--exit-button-icon-color`: sets the color of the icon.
 * - `--exit-button-backdrop-filter`: sets the backdrop filter of the button.
 * - `--exit-button-border`: sets the border of the button (defaults to `none`).
 * - `--exit-button-disabled-icon-opacity`: sets the opacity of the icon in disabled state.
 */
const ExitButton = forwardRef<HTMLButtonElement, ExitButtonProps>(
	function ExitButton(
		{ className = '', label = 'Exit', icon, ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['exit-button', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<Button
				ref={ref}
				size='large'
				className={classes}
				label={label}
				buttonType='button'
				startIcon={{
					name: icon?.name ?? 'xmark',
					appearance: icon?.appearance ?? 'solid',
					iconSize: 'md',
					widthType: 'fixed',
				}}
				{...otherProps}
			/>
		);
	},
);

export default ExitButton;
