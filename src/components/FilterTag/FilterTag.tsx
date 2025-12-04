import React, { forwardRef, useState } from 'react';
import { faTimes } from '@fortawesome/pro-solid-svg-icons';

import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './FilterTag.module.css';
import Icon from '../Icon';
import LineClamp from '../LineClamp';

export type FilterTagSizes = 'sm' | 'md' | 'lg';

export type FilterTagVariants = 'gray' | 'brand';

export type FilterTagProps = {
	/**
	 * Title of the filter tag
	 */
	title: string;
	/**
	 * The size of the filter tag
	 */
	size?: FilterTagSizes;
	/**
	 * The variant of the filter tag
	 */
	variant?: FilterTagVariants;
	/**
	 * Aria label attribute for screen readers
	 */
	'aria-label'?: string;
} & SVComponent &
	React.ButtonHTMLAttributes<HTMLButtonElement>;

/**
 * The FilterTag component displays a filter tag, which can be used to remove LEO search filters.
 *
 * The `aria-label` prop will override the default screen reader only label of `Remove filter "{title}"`.
 */
const FilterTag = forwardRef<HTMLDivElement, FilterTagProps>(
	function FilterTag(
		{
			size = 'sm',
			variant = 'gray',
			title,
			className = '',
			disabled,
			...args
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'filter-tag',
				size,
				variant,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		const ariaLabel =
			args?.['aria-label'] || `Remove filter "${title}"`;
		const sanitizedArgs = { ...args };
		delete sanitizedArgs['aria-label'];
		const [a11yLabel, setA11lyLabel] = useState<string>('');

		return (
			<ErrorBoundary name='FilterTag'>
				<div
					className={classes}
					aria-disabled={disabled}
					ref={ref}
				>
					<span
						className='sr-only'
						aria-relevant='all'
						aria-live='polite'
					>
						{a11yLabel}
					</span>
					<button
						className={styles['mobile-button']}
						aria-label={ariaLabel}
						{...sanitizedArgs}
					/>
					<span
						className={styles.title}
						aria-hidden='true'
						onMouseEnter={() =>
							setA11lyLabel(`${title} filter`)
						}
						onMouseLeave={() => setA11lyLabel('')}
					>
						<LineClamp maxLine={1}>{title}</LineClamp>
					</span>
					<div className={styles['button-wrapper']}>
						<button
							disabled={disabled}
							className={styles.button}
							aria-label={ariaLabel}
							onMouseEnter={() =>
								setA11lyLabel(`${ariaLabel}`)
							}
							onMouseLeave={() => setA11lyLabel('')}
							{...sanitizedArgs}
						/>
						<Icon
							def={faTimes}
							aria-hidden='true'
							iconSize='custom'
							widthType='inherit'
						/>
					</div>
				</div>
			</ErrorBoundary>
		);
	},
);

export default FilterTag;
