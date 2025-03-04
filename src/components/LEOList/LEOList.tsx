import React, { forwardRef, useState } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import LEOFilters, { LEOFilter } from '../LEOFilters';
import FilterBar, { FilterBarProps } from '../FilterBar';
import PaginatedSlides, {
	PaginatedSlidesProps,
} from '../PaginatedSlides';
import Button from '../Button';
import styles from './LEOList.module.css';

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
	/**
	 * Arguments for the Filter Bar component
	 */
	filterBarArgs?: Omit<FilterBarProps, 'children'>;
	/**
	 * Arguments for the Paginated Slides component
	 */
	paginatedSlidesArgs?: Omit<PaginatedSlidesProps, 'children'>;
} & SVComponent &
	Omit<React.HtmlHTMLAttributes<HTMLDivElement>, 'results'>;

/**
 * The LEO List component displays a searchable list of Listings, Events, or Offers.
 */
const LEOList = forwardRef<HTMLDivElement, LEOListProps>(
	function LEOList(
		{
			className = '',
			showMap = false,
			filters = [],
			sponsoredResults,
			results,
			map,
			filterBarArgs = {
				pageType: 'listings',
				resultCount: 0,
				selectedFilters: [],
			},
			paginatedSlidesArgs = {
				currentPage: 1,
				totalPages: 1,
			},
			...otherProps
		},
		ref,
	) {
		const hasMap = !!showMap && !!map;

		const [isMapVisible, setIsMapVisible] = useState(false);

		const classes = getClasses({
			classes: [
				'leo-list',
				hasMap ? 'with-map' : 'without-map',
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
					{!hasMap && (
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
								{...(filterBarArgs as FilterBarProps)}
							>
								<LEOFilters filters={filters} />
							</FilterBar>
						</div>
						{!!sponsoredResults && (
							<div
								className={`sponsored-results ${
									styles['sponsored-results']
								}${isMapVisible ? ' map-visible' : ''}`}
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
								className={`results ${styles.results}${
									isMapVisible ? ' map-visible' : ''
								}`}
							>
								<span
									className={`result-heading ${styles['result-heading']}`}
								>
									<span
										className={`count ${styles.count}`}
									>
										({filterBarArgs.resultCount})
									</span>{' '}
									All Results
								</span>
								<PaginatedSlides
									{...(paginatedSlidesArgs as PaginatedSlidesProps)}
								>
									{results}
								</PaginatedSlides>
							</div>
						)}
					</div>
					{!!hasMap && (
						<div
							className={`map-cont ${styles['map-cont']}${
								isMapVisible ? ' map-visible' : ''
							}`}
						>
							{map}
						</div>
					)}
					{!!hasMap && (
						<div
							className={`sticky-button ${styles['sticky-button']}`}
						>
							<Button
								onClick={() =>
									setIsMapVisible((prev) => !prev)
								}
								size='xlarge'
								startIcon={{
									name: isMapVisible
										? 'xmark'
										: 'map-location-dot',
									appearance: 'regular',
								}}
								aria-label={`${
									isMapVisible ? 'Close' : 'Open'
								} Map`}
							>
								{isMapVisible ? 'Close Map' : 'Map'}
							</Button>
						</div>
					)}
				</div>
			</ErrorBoundary>
		);
	},
);

export default LEOList;
