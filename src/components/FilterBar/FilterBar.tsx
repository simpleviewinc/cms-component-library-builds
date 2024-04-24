import React, { forwardRef, useState } from 'react';
import { SVComponentWithChildren } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import FilterBarDefault, { FilterBarDefaultProps } from './FilterBarDefault';
import FilterOverlay from '../FilterOverlay';
import ErrorBoundary from '../ErrorBoundary';
import styles from './FilterBar.module.css';

export type FilterBarProps =
	SVComponentWithChildren &
	FilterBarDefaultProps &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The Filter Bar visually represents and manages active filters, enhancing the overall usability of the LEO module.
 */
const FilterBar = forwardRef<HTMLDivElement, FilterBarProps>(
	function FilterBar(
		{
			pageType = 'listings',
			resultCount,
			selectedFilters = [],
			setSelectedFilters,
			className = '',
			children,
			...args
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['filter-bar', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const [filterOverlayOpen, setFilterOverlayOpen] = useState<boolean>(false);

		return (
			<ErrorBoundary name='FilterBar'>
				<div
					ref={ref}
					className={classes}
					{...args}
				>
					<FilterBarDefault
						resultCount={resultCount}
						pageType={pageType}
						selectedFilters={selectedFilters}
						setSelectedFilters={setSelectedFilters}
						setFilterOverlayOpen={setFilterOverlayOpen}
					/>
				</div>
				<FilterOverlay
					isOpen={filterOverlayOpen}
					setIsOpen={setFilterOverlayOpen}
				>
					{children}
				</FilterOverlay>
			</ErrorBoundary>
		);
	},
);

export default FilterBar;
