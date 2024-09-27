import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './LEOFilters.module.css';
import { LEOFilter } from './types';
import LEOFilterControl from './LEOFilterControl';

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
	function LEOFilters(
		{ filters, className = '', ...otherProps },
		ref,
	) {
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
				>
					{filters.map(
						({ type, label, name, value, onChange }) => (
							<LEOFilterControl
								key={name}
								type={type}
								label={label}
								name={name}
								value={value}
								onChange={onChange}
							/>
						),
					)}
				</div>
			</ErrorBoundary>
		);
	},
);

export default LEOFilters;
