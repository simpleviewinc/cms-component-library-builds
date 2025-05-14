import React, { forwardRef, useEffect, useState } from 'react';
import { debounce } from 'lodash';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import LEOFilters, { LEOFilter } from '../LEOFilters';
import FilterBar, { FilterBarProps } from '../FilterBar';
import PaginatedSlides, {
	PaginatedSlidesProps,
} from '../PaginatedSlides';
import Button from '../Button';
import ButtonGroup from '../ButtonGroup';
import styles from './LEOList.module.css';

export type LEOListProps = {
	/**
	 * Controls whether the map is shown
	 */
	showMap?: boolean;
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
	filterBarArgs?: Omit<
		FilterBarProps,
		'children' | 'isFilterOverlayOpen' | 'setIsFilterOverlayOpen'
	>;
	/**
	 * Arguments for the Paginated Slides component
	 */
	paginatedSlidesArgs?: Omit<PaginatedSlidesProps, 'children'>;
	/**
	 * Function to handle clearing all filters
	 */
	onFiltersClear?: () => void;
	/**
	 * React state for handling map open state on mobile/tablet
	 */
	isMapVisible?: boolean;
	/**
	 * React state setter for handling map open state on mobile/tablet
	 */
	setIsMapVisible?: React.Dispatch<React.SetStateAction<boolean>>;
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
			onFiltersClear,
			isMapVisible: isMapVisibleArg,
			setIsMapVisible: setIsMapVisibleArg,
			...otherProps
		},
		ref,
	) {
		const hasMap = !!showMap && !!map;

		const [resizeKey, setResizeKey] = useState(Math.random());
		const [isMapVisibleFallback, setIsMapVisibleFallback] =
			useState(false);

		// use the provided state setter or fallback to internal state
		const isMapVisible = setIsMapVisibleArg
			? isMapVisibleArg
			: isMapVisibleFallback;
		const setIsMapVisible =
			setIsMapVisibleArg || setIsMapVisibleFallback;

		const [isFilterMenuOpen, setIsFilterMenuOpen] = useState(false);

		const classes = getClasses({
			classes: [
				'leo-list',
				hasMap ? 'with-map' : 'without-map',
				filterBarArgs.useBookDirect
					? 'with-bookdirect'
					: 'without-bookdirect',
				sponsoredResults
					? 'with-sponsored-results'
					: 'without-sponsored-results',
				`page-${paginatedSlidesArgs?.currentPage || 1}`,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		useEffect(() => {
			if (typeof window === 'undefined') return () => {};
			function handleResize() {
				if (isFilterMenuOpen) setIsFilterMenuOpen(false);
				setResizeKey(Math.random());
			}

			const debounceResize = debounce(() => handleResize(), 100);

			['resize', 'orentationchange'].forEach((event) => {
				window.addEventListener(event, debounceResize);
			});

			return () => {
				['resize', 'orentationchange'].forEach((event) => {
					window.removeEventListener(event, debounceResize);
				});
			};
		}, [isFilterMenuOpen]);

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
							<span
								className={`search-result-string ${styles['search-result-string']}`}
							>
								Showing{' '}
								<span
									className={`count ${styles.count}`}
								>
									{filterBarArgs.resultCount}
								</span>{' '}
								{filterBarArgs.resultCount === 1
									? 'result'
									: 'results'}
							</span>
							<div
								className={`${styles.pane} ${styles.filters}`}
							>
								<LEOFilters
									key={resizeKey}
									filters={filters}
								/>
							</div>
							<Button
								size='xlarge'
								variant='secondaryGray'
								onClick={() => {
									onFiltersClear?.();
									setIsFilterMenuOpen(false);
								}}
							>
								Clear All
							</Button>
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
								key={resizeKey}
								isFilterOverlayOpen={isFilterMenuOpen}
								setIsFilterOverlayOpen={
									setIsFilterMenuOpen
								}
							>
								<div
									className={`${styles.overlay} ${styles.filters}`}
								>
									<LEOFilters
										key={resizeKey}
										filters={filters}
									/>
								</div>
								<div
									className={`sticky-button ${styles['sticky-button']}`}
								>
									<ButtonGroup>
										<Button
											size='small'
											startIcon={{
												name: 'trash-can',
												appearance: 'regular',
											}}
											onClick={() => {
												onFiltersClear?.();
												setIsFilterMenuOpen(
													false,
												);
											}}
										>
											Clear All
										</Button>
										<Button
											size='small'
											startIcon={{
												name: 'check',
												appearance: 'regular',
											}}
											onClick={() =>
												setIsFilterMenuOpen(
													false,
												)
											}
										>
											Apply
										</Button>
									</ButtonGroup>
								</div>
							</FilterBar>
						</div>
						{!!sponsoredResults &&
							paginatedSlidesArgs?.currentPage === 1 && (
								<div
									className={`sponsored-results ${
										styles['sponsored-results']
									}${
										isMapVisible
											? ' map-visible'
											: ''
									}`}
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
									className={`result-heading all-results ${styles['result-heading']} ${styles['all-results']}`}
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
					{(!!hasMap || !!filterBarArgs.useBookDirect) && (
						<div
							className={`sticky-button ${styles['sticky-button']}`}
						>
							<ButtonGroup>
								{!!filterBarArgs.useBookDirect && (
									<Button
										onClick={() =>
											setIsFilterMenuOpen(true)
										}
										size='xlarge'
										startIcon={{
											name: 'sliders-simple',
											appearance: 'regular',
										}}
									>
										Filters
										{!!filterBarArgs.selectedFilters
											.length &&
											` (${filterBarArgs.selectedFilters.length})`}
									</Button>
								)}
								{!!hasMap && (
									<Button
										onClick={() =>
											setIsMapVisible(
												(prev) => !prev,
											)
										}
										size='xlarge'
										startIcon={{
											name: isMapVisible
												? 'xmark'
												: 'map-location-dot',
											appearance: 'regular',
										}}
										aria-label={`${
											isMapVisible
												? 'Close'
												: 'Open'
										} Map`}
									>
										{isMapVisible
											? 'Close Map'
											: 'Map'}
									</Button>
								)}
							</ButtonGroup>
						</div>
					)}
				</div>
			</ErrorBoundary>
		);
	},
);

export default LEOList;
