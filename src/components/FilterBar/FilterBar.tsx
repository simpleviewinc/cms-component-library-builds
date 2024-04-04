import React, { forwardRef } from 'react';

import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './FilterBar.module.css';

export type FilterBarPageTypes = 'listings' | 'events' | 'offers';

export type FilterBarProps = {
	/**
	 * Determines which filters to display
	 */
	pageType?: FilterBarPageTypes;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The Filter Bar visually represents and manages active filters, enhancing the overall usability of the LEO module.
 */
const FilterBar = forwardRef<HTMLDivElement, FilterBarProps>(
	function FilterBar(
		{ pageType = 'listings', className = '', ...args },
		ref,
	) {
		const classes = getClasses({
			classes: ['filter-bar', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='FilterBar'>
				<div
					ref={ref}
					className={classes}
					{...args}
				>
					<p>Filter Bar Component - {pageType}</p>
				</div>
			</ErrorBoundary>
		);
	},
);

export default FilterBar;
