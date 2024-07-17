import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithChildren } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Icon, { IconProps } from '../Icon';
import styles from './ExpandButton.module.css';

export type ExpandButtonProps = {
	/**
	 * Font Awesome icon to be placed to the left of the button text. If nothing is passed in, no icon will show.
	 */
	icon?: IconProps;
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
				<button
					ref={ref}
					className={classes}
					aria-label={ariaLabel}
					{...sanitizedArgs}
				>
					{!!icon && (
						<Icon
							{...icon}
							className={styles['button-icon']}
							iconSize='md'
						/>
					)}
					<span className={styles['button-text']}>
						{children}
					</span>
				</button>
			</ErrorBoundary>
		);
	},
);

export default ExpandButton;
