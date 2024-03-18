import React, { forwardRef } from 'react';

import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './AmenityLabel.module.css';
import Icon, { IconProps } from '../Icon';

export type AmenityLabelSizes = 'sm' | 'lg';

export type AmenityLabelProps = {
	/**
	 * The size variant of the amenity label
	 */
	size?: AmenityLabelSizes;
	/**
	 * Aria label attribute for screen readers
	 */
	'aria-label'?: string;
	/**
	 * The title of the amenity
	 */
	title?: string;
	/**
	 * The icon to display
	 */
	icon?: IconProps;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * A visual indication of an amenity that a listing has.
 *
 * The `aria-label` prop will override the default screen reader only label of "Amenity".
 *
 * See the "System Assets/Icon" component for icon options.
 */
const AmenityLabel = forwardRef<HTMLDivElement, AmenityLabelProps>(
	function AmenityLabel(
		{ title, icon, size = 'sm', className = '', ...args },
		ref,
	) {
		const classes = getClasses({
			classes: [
				'amenity-label',
				size,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		const ariaLabel = args?.['aria-label'] || 'Amenity';
		const sanitizedArgs = { ...args };
		delete sanitizedArgs['aria-label'];

		return (
			<ErrorBoundary name='AmenityLabel'>
				<div
					ref={ref}
					className={classes}
					{...sanitizedArgs}
				>
					{!!icon && (
						<Icon
							className={styles.icon}
							name={icon.name}
							appearance={icon.appearance}
							iconSize='custom'
							widthType='fixed'
						/>
					)}
					<span className={styles.title}>
						<span className='sr-only'>{ariaLabel}</span>
						{title}
					</span>
				</div>
			</ErrorBoundary>
		);
	},
);

export default AmenityLabel;
