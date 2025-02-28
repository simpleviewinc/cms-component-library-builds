import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import LEOFilters, { LEOFilter } from '../LEOFilters';
import FilterBar, { FilterBarProps } from '../FilterBar';
import PaginatedSlides, {
	PaginatedSlidesProps,
} from '../PaginatedSlides';
import styles from './LEOList.module.css';
import Button from '../Button';

export type LEOListProps = {
	/**
	 * Controls whether the map is shown
	 */
	showMap?: boolean;
	/**
	 * Controls whether to show the date range and guest count controls for Book Direct
	 */
	useBookDirect?: boolean;
	/**
	 * Filter controls
	 */
	filters?: LEOFilter[];
	/**
	 * Children to display in the sponsored results area
	 */
	sponsoredResults?: React.ReactNode;
	/**
	 * Children to display in the results area
	 */
	results?: React.ReactNode;
	/**
	 * Children to display in the map area
	 */
	map?: React.ReactNode;
} & SVComponent &
	Omit<
		FilterBarProps,
		'children' | 'className' | 'style' | 'results'
	> &
	Omit<
		PaginatedSlidesProps,
		'children' | 'className' | 'style' | 'aria-label' | 'results'
	> &
	Omit<React.HtmlHTMLAttributes<HTMLDivElement>, 'results'>;

/**
 * The LEO List component displays a searchable list of Listings, Events, or Offers.
 */
const LEOList = forwardRef<HTMLDivElement, LEOListProps>(
	function LEOList(
		{
			// LEOList
			className = '',
			showMap = false,
			filters = [],
			sponsoredResults,
			results,
			map,
			// FilterBar
			pageType = 'listings',
			resultCount = 0,
			selectedFilters = [],
			setSelectedFilters,
			useBookDirect = false,
			startDate,
			endDate,
			setStartDate,
			setEndDate,
			guestCount,
			onGuestCountChange,
			// PaginatedSlides
			currentPage = 1,
			totalPages = 1,
			onPageChange,
			paginationAriaLabel,
			alwaysShowPagination = false,
			// ...rest
			...otherProps
		},
		ref,
	) {
		const shouldShowMap = !!showMap && !!map;

		const classes = getClasses({
			classes: [
				'leo-list',
				shouldShowMap ? 'with-map' : 'without-map',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='LEOList'>
				<div
					ref={ref}
					className={classes}
					{...otherProps}
				>
					{!shouldShowMap && (
						<div
							className={`filters-cont ${styles['filters-cont']}`}
						>
							<LEOFilters filters={filters} />
						</div>
					)}
					<div
						className={`results-cont ${styles['results-cont']}`}
					>
						<div
							className={`filter-bar-cont ${styles['filter-bar-cont']}`}
						>
							<FilterBar
								pageType={pageType}
								resultCount={resultCount}
								selectedFilters={selectedFilters}
								setSelectedFilters={setSelectedFilters}
								useBookDirect={useBookDirect}
								startDate={startDate}
								endDate={endDate}
								setStartDate={setStartDate}
								setEndDate={setEndDate}
								guestCount={guestCount}
								onGuestCountChange={onGuestCountChange}
							>
								<LEOFilters filters={filters} />
							</FilterBar>
						</div>
						{!!sponsoredResults && (
							<div
								className={`sponsored-results ${styles['sponsored-results']}`}
							>
								<span
									className={`result-heading ${styles['result-heading']}`}
								>
									Sponsored Results
								</span>
								<div
									className={`results-list ${styles['results-list']}`}
								>
									{sponsoredResults}
								</div>
							</div>
						)}
						{!!results && (
							<div
								className={`results ${styles.results}`}
							>
								<span
									className={`result-heading ${styles['result-heading']}`}
								>
									<span
										className={`count ${styles.count}`}
									>
										({resultCount})
									</span>{' '}
									All Results
								</span>
								<PaginatedSlides
									currentPage={currentPage}
									totalPages={totalPages}
									onPageChange={onPageChange}
									aria-label={paginationAriaLabel}
									alwaysShowPagination={
										alwaysShowPagination
									}
								>
									{results}
								</PaginatedSlides>
							</div>
						)}
					</div>
					{!!shouldShowMap && (
						<div
							className={`map-cont ${styles['map-cont']}`}
						>
							{map}
						</div>
					)}
					{!!shouldShowMap && (
						<div
							className={`sticky-button ${styles['sticky-button']}`}
						>
							<Button size='xlarge'>Map</Button>
						</div>
					)}
				</div>
			</ErrorBoundary>
		);
	},
);

export default LEOList;
