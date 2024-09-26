import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './LEOFilters.module.css';

export type LEOFilter<T = unknown> = {
	/**
	 * The type of control used by the filter
	 */
	type:
		| 'search'
		| 'text'
		| 'textarea'
		| 'checkbox'
		| 'radio'
		| 'toggle'
		| 'select'
		| 'slider'
		| 'number'
		| 'daterange'
		| 'location';
	/**
	 * The label of the filter control
	 */
	label: string;
	/**
	 * Current value of the filter
	 */
	value: T;
	/**
	 * Callback when the filter value changes (accepts a callback function or React state setter)
	 */
	onChange: (
		value: T,
	) => void | React.Dispatch<React.SetStateAction<T>>;
};

export type LEOFiltersProps = {
	/**
	 * Filter controls
	 */
	filters: LEOFilter[];
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * LEO Filters displays a list of programmatically defined filters.
 */
const LEOFilters = forwardRef<HTMLDivElement, LEOFiltersProps>(
	function LEOFilters({ className = '', ...otherProps }, ref) {
		const classes = getClasses({
			classes: ['leo-filters', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='LEOFilters'>
				<div
					ref={ref}
					className={classes}
					{...otherProps}
				/>
			</ErrorBoundary>
		);
	},
);

export default LEOFilters;
