import React, { forwardRef, useState } from 'react';
import { SVComponentWithChildren } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import FilterBarDefault from './FilterBarDefault';
import FilterOverlay from '../FilterOverlay';
import ErrorBoundary from '../ErrorBoundary';
import styles from './FilterBar.module.css';

export type FilterBarPageTypes = 'listings' | 'events' | 'offers';

export type FiltersTypes = {
	id: string;
	label: string;
};

export type FilterBarProps = {
	/**
	 * Determines which filters to display.
	 */
	pageType?: FilterBarPageTypes;
	/**
	 * The number of LEO Slides displayed.
	 */
	resultCount: number;
	/**
	 * An array of the selected filters to display as tags.
	 */
	selectedFilters: FiltersTypes[] | [];
	/**
	 * React state setter for the selected filters.
	 */
	setSelectedFilters: React.Dispatch<
		React.SetStateAction<FiltersTypes[] | []>
	>;
	/**
	 * Will display the Book Direct variant, only if the `pageType` is also set to `listing`.
	 */
	useBookDirect?: boolean;
	/**
	 * The current start date if using the Book Direct variant. Should be an ISO 8601 string.
	 */
	startDate?: string;
	/**
	 * React state setter for the start date if using the Book Direct variant.
	 */
	setStartDate?: React.Dispatch<
		React.SetStateAction<string | undefined>
	>;
	/**
	 * The current end date if using the Book Direct variant. Should be an ISO 8601 string.
	 */
	endDate?: string;
	/**
	 * React state setter for the end date if using the Book Direct variant.
	 */
	setEndDate?: React.Dispatch<
		React.SetStateAction<string | undefined>
	>;
	/**
	 * The current guest count if using the Book Direct variant.
	 */
	guestCount?: number;
	/**
	 * React state setter for the guest count if using the Book Direct variant.
	 */
	onGuestCountChange?: (target: number) => void;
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
} & SVComponentWithChildren &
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
			useBookDirect = false,
			startDate,
			endDate,
			setStartDate,
			setEndDate,
			guestCount,
			onGuestCountChange,
			isFilterOverlayOpen = false,
			setIsFilterOverlayOpen,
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
						setSelectedFilters={setSelectedFilters}
						setFilterOverlayOpen={setFilterOverlayOpen}
						startDate={startDate}
						endDate={endDate}
						setStartDate={setStartDate}
						setEndDate={setEndDate}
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
