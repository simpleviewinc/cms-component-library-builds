import React, { forwardRef } from 'react';
import { getClasses } from '../../lib/componentLib';
import Button, { ButtonProps } from '../Button';
import styles from './ExitButton.module.css';

export type ExitButtonProps = Omit<
	ButtonProps,
	'size' | 'variant' | 'startIcon' | 'endIcon' | 'children'
>;

/**
 * The ExitButton component is a re-styled Button component with a cross icon.
 */
const ExitButton = forwardRef<HTMLButtonElement, ExitButtonProps>(
	function ExitButton(
		{
			className = '',
			label = 'Exit',
			buttonType = 'button',
			...otherProps
		},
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
				buttonType={buttonType}
				startIcon={{
					name: 'xmark',
					appearance: 'solid',
					iconSize: 'md',
					widthType: 'fixed',
				}}
				{...otherProps}
			/>
		);
	},
);

export default ExitButton;
