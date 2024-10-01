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
 *
 * The `filters` prop should be an array of objects, each with the following properties:
 * - `title`: The text displayed above the filter control in the UI.
 * - `uiControl`: The UI control type that should be used for the filter.
 * - `onChange`: A callback function that is called when the filter control value changes, the new value is passed in as the only argument.
 * - `value`: The current value of the filter.
 *
 * The `uiControl` value determines what additional properties are valid for the filter control
 * and the data type of the filter value.
 *
 * For example, if `uiControl` is `search`, then all properties of the `<SearchInput>` component
 * are valid, and the `value` should be a string.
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
					{filters.map((filterProps) => (
						<LEOFilterControl
							key={filterProps.title}
							{...filterProps}
						/>
					))}
				</div>
			</ErrorBoundary>
		);
	},
);

export default LEOFilters;
