import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { getClasses } from '../../lib/componentLib';
import { SVComponentWithChildren } from '../../types/shared';
import { IconProps } from '../Icon';
import Button from '../Button';
import styles from '../Button/Button.module.css';

export type ExpandButtonProps = {
	/**
	 * Font Awesome icon to be placed to the left of the button text. If nothing is passed in, no icon will show.
	 */
	icon?: Omit<IconProps, 'iconSize' | 'customSize' | 'widthType'>;
	/**
	 * Aria label attribute for screen readers
	 */
	'aria-label'?: string;
} & SVComponentWithChildren &
	React.ButtonHTMLAttributes<HTMLButtonElement>;

/**
 * ExpandButton outputs a button with an icon and custom text. Ideal for triggering hidden content to show.
 */
const ExpandButton = forwardRef<HTMLButtonElement, ExpandButtonProps>(
	function ExpandButton(
		{ children, icon = undefined, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['expand-button', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		const ariaLabel = otherProps?.['aria-label'];
		const sanitizedArgs = { ...otherProps };
		delete sanitizedArgs['aria-label'];

		return (
			<ErrorBoundary name='ExpandButton'>
				<Button
					className={classes}
					ref={ref}
					label={ariaLabel || 'expand content'}
					size='small'
					startIcon={
						icon && {
							...icon,
							iconSize: 'md',
						}
					}
					{...sanitizedArgs}
				>
					{children}
				</Button>
			</ErrorBoundary>
		);
	},
);

export default ExpandButton;
