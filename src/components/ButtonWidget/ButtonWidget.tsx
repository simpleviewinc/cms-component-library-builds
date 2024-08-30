import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Link, { LinkProps } from '../Link';
import Icon, { IconProps } from '../Icon';
import styles from './ButtonWidget.module.css';

export type ButtonWidgetProps = {
	/**
	 * The link to be used in the widget
	 */
	link: LinkProps;
	/**
	 * The link button text
	 */
	buttonText: string;
	/**
	 * Option to align the button
	 */
	alignment?: 'left' | 'center' | 'right';
	/**
	 * Option to add an icon to the left of the button text
	 */
	startIcon?: IconProps;
	/**
	 * Option to add an icon to the right of the button text
	 */
	endIcon?: IconProps;
	/**
	 * Aria label attribute for screen readers
	 */
	'aria-label'?: string;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The Button Widget renders a button link with an optional horizontal alignment
 */
const ButtonWidget = forwardRef<HTMLDivElement, ButtonWidgetProps>(
	function ButtonWidget(
		{
			link,
			buttonText,
			alignment = 'left',
			startIcon = undefined,
			endIcon = undefined,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'button-widget',
				`align-${alignment}`,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		const ariaLabel = otherProps?.['aria-label'];
		const sanitizedArgs = { ...otherProps };
		delete sanitizedArgs['aria-label'];

		return (
			<ErrorBoundary name='ButtonWidget'>
				<div
					ref={ref}
					className={classes}
					{...sanitizedArgs}
				>
					<Link
						className={styles.button}
						{...link}
						aria-label={ariaLabel}
					>
						{!!startIcon && (
							<Icon
								className={styles['start-icon']}
								{...startIcon}
							/>
						)}
						{buttonText}
						{!!endIcon && (
							<Icon
								className={styles['end-icon']}
								{...endIcon}
							/>
						)}
					</Link>
				</div>
			</ErrorBoundary>
		);
	},
);

export default ButtonWidget;
