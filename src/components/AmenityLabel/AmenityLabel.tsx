import React from 'react';

import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithRef } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Icon, { IconProps } from '../Icon';
import styles from './AmenityLabel.module.css';

export type AmenityLabelSizes = 'sm' | 'lg';

export type AmenityLabelProps = {
	/**
	 * The title of the amenity
	 */
	title: string;
	/**
	 * The icon to display
	 */
	icon?: IconProps;
	/**
	 * The size variant of the amenity label
	 */
	size?: AmenityLabelSizes;
	/**
	 * Aria label attribute for screen readers
	 */
	'aria-label'?: string;
} & SVComponentWithRef;

/**
 * A visual indication of an amenity that a listing has.
 *
 * The `aria-label` prop will override the default screen reader only label of "Amenity".
 *
 * See the "System Assets/Icon" component for icon options.
 */
const AmenityLabel = ({
	title,
	icon,
	size = 'sm',
	className = '',
	ref,
	...args
}: AmenityLabelProps) => {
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

	if (!title) {
		if (
			typeof process !== 'undefined' &&
			process?.env?.NODE_ENV !== 'production'
		) {
			// eslint-disable-next-line no-console
			console.error(
				'`title` prop is required for `AmenityLabel`',
			);
		}

		return null;
	}

	return (
		<ErrorBoundary name='AmenityLabel'>
			<div
				ref={ref}
				className={classes}
				{...sanitizedArgs}
			>
				{!!icon && (
					<Icon
						{...icon}
						className={styles.icon}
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
};
export default AmenityLabel;
