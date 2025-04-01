import React, { forwardRef, useState } from 'react';
import { SVComponentWithChildren } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import FilterBarDefault from './FilterBarDefault';
import FilterOverlay from '../FilterOverlay';
import ErrorBoundary from '../ErrorBoundary';
import type { FilterBarDefaultProps } from './FilterBarDefault';
import styles from './FilterBar.module.css';

export type FilterBarPageTypes = 'listings' | 'events' | 'offers';

export type FilterBarProps = {
	/**
	 * Whether or not the filter overlay is open
	 */
	isFilterOverlayOpen?: boolean;
	/**
	 * React state setter for filter overlay open/close
	 */
	setIsFilterOverlayOpen?: React.Dispatch<
		React.SetStateAction<boolean>
	>;
} & Omit<FilterBarDefaultProps, 'setFilterOverlayOpen'> &
	SVComponentWithChildren &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The Filter Bar visually represents and manages active filters, enhancing the overall usability of the LEO module.
 */
const FilterBar = forwardRef<HTMLDivElement, FilterBarProps>(
	function FilterBar(
		{
			pageType = 'listings',
			resultCount,
			selectedFilters,
			filters,
			useBookDirect = false,
			startDate,
			endDate,
			setStartDate,
			setEndDate,
			guestCount,
			onGuestCountChange,
			isFilterOverlayOpen = false,
			setIsFilterOverlayOpen,
			onFilterRemove,
			onFiltersClear,
			className = '',
			children,
			...args
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'filter-bar',
				pageType,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});
		const [
			filterOverlayOpenFallback,
			setFilterOverlayOpenFallback,
		] = useState<boolean>(isFilterOverlayOpen);

		// use the provided state setter or fallback to internal state
		const filterOverlayOpen = setIsFilterOverlayOpen
			? isFilterOverlayOpen
			: filterOverlayOpenFallback;
		const setFilterOverlayOpen =
			setIsFilterOverlayOpen || setFilterOverlayOpenFallback;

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
						useBookDirect={useBookDirect}
						selectedFilters={selectedFilters}
						filters={filters}
						setFilterOverlayOpen={setFilterOverlayOpen}
						startDate={startDate}
						endDate={endDate}
						setStartDate={setStartDate}
						setEndDate={setEndDate}
						onFilterRemove={onFilterRemove}
						onFiltersClear={onFiltersClear}
						guestCount={guestCount}
						onGuestCountChange={onGuestCountChange}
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
