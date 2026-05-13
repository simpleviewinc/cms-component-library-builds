import React, { useEffect, useMemo, useRef, useState } from 'react';
import debounce from 'lodash-es/debounce';
import {
	faCheck,
	faSlidersSimple,
} from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithRef } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import SearchInput from '../SearchInput';
import Button from '../Button';
import FilterOverlay from '../FilterOverlay';
import RadioGroup from '../RadioGroup';
import RadioButton from '../RadioButton';
import { SearchFilterBarFilterButton } from './SearchFilterBarTypes';
import SearchFilterBarInfo from './SearchFilterBarInfo';
import { Text } from '../Text';
import styles from './SearchFilterBar.module.css';

export type SearchFilterBarProps = {
	/**
	 * Defines the possible data types to filter on
	 */
	filterButtons?: SearchFilterBarFilterButton[];
	/**
	 * Programmatic name of the active filter button
	 */
	selectedFilterButton?: SearchFilterBarFilterButton['name'];
	/**
	 * Programmatic name of the default filter button
	 */
	defaultFilterButton?: SearchFilterBarFilterButton['name'];
	/**
	 * Callback function to run when a filter button is clicked
	 */
	onFilterButtonChange?: (name?: string) => void;
	/**
	 * Search query string
	 */
	query?: string;
	/**
	 * Callback function to run when search query string changes
	 */
	onQueryChange?: (query: string) => void;
	/**
	 * When true, displays a submit button and only triggers `onQueryChange` when
	 * the button is clicked or Enter is pressed, rather than on every keystroke.
	 * When false (default), search updates automatically as the user types.
	 */
	showSearchSubmitButton?: boolean;
} & SVComponentWithRef;

/**
 * The Search Filter Bar adds user controls and filters to the search results page
 */
const SearchFilterBar = ({
	filterButtons,
	selectedFilterButton,
	defaultFilterButton = 'all',
	showSearchSubmitButton = false,
	onFilterButtonChange,
	query,
	onQueryChange,
	className = '',
	ref,
	...otherProps
}: SearchFilterBarProps) => {
	const [isFilterOverlayOpen, setIsFilterOverlayOpen] =
		useState(false);
	const [pendingQuery, setPendingQuery] = useState(query || '');

	const prevQuery = useRef(query);
	useEffect(() => {
		if (prevQuery.current !== query) {
			setPendingQuery(query || '');
			prevQuery.current = query;
		}
	}, [query]);

	const filterParams = useMemo(() => {
		if (!filterButtons) {
			return {
				isDefaultFilter: false,
				defaultFilter: undefined,
				selectedFilter: undefined,
			};
		}

		const defaultFilter = filterButtons.find(
			({ name }) => name === defaultFilterButton,
		);

		if (defaultFilterButton === selectedFilterButton) {
			return {
				isDefaultFilter: true,
				defaultFilter,
				selectedFilter: defaultFilter,
			};
		}

		const selectedFilter = filterButtons.find(
			({ name }) => name === selectedFilterButton,
		);

		if (!selectedFilter) {
			return {
				isDefaultFilter: true,
				defaultFilter,
				selectedFilter: defaultFilter,
			};
		}

		return {
			isDefaultFilter: false,
			defaultFilter,
			selectedFilter,
		};
	}, [defaultFilterButton, filterButtons, selectedFilterButton]);

	const { isDefaultFilter, selectedFilter, defaultFilter } =
		filterParams;

	const classes = getClasses({
		classes: [
			'search-filter-bar',
			selectedFilter && !isDefaultFilter ? 'active-controls' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	if (
		typeof process !== 'undefined' &&
		process?.env?.NODE_ENV !== 'production'
	) {
		/* eslint-disable no-console */
		if (!!selectedFilterButton && !selectedFilter?.name) {
			console.warn(
				`\`SearchFilterBar\`: Invalid \`selectedFilterButton\` prop, cannot find \`filterButton\` with \`name\` "${selectedFilterButton}".`,
			);
		}
		if (!!defaultFilterButton && !defaultFilter) {
			console.warn(
				`\`SearchFilterBar\`: Invalid \`defaultFilterButton\` prop, cannot find \`filterButton\` with \`name\` "${selectedFilterButton}".`,
			);
		}
		/* eslint-enable no-console */
	}

	function handleFilterButtonChange(val: string) {
		onFilterButtonChange?.(val);
	}

	useEffect(() => {
		if (typeof window === 'undefined') return () => {};
		function handleResize() {
			setIsFilterOverlayOpen(false);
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
	}, []);

	return (
		<ErrorBoundary name='SearchFilterBar'>
			<div
				ref={ref}
				className={classes}
				{...otherProps}
			>
				{showSearchSubmitButton ? (
					<form
						onSubmit={(e) => {
							e.preventDefault();
							onQueryChange?.(pendingQuery);
						}}
					>
						<SearchInput
							className={`search-field ${styles['search-field']}`}
							name='search'
							label='Search'
							defaultValue={query}
							onChange={(e) => {
								const val = e.currentTarget.value;
								setPendingQuery(val);
							}}
							showSearchSubmitButton
							labelHidden
						/>
					</form>
				) : (
					<SearchInput
						className={`search-field ${styles['search-field']}`}
						name='search'
						label='Search'
						defaultValue={query}
						onChange={(e) =>
							onQueryChange?.(e.currentTarget.value)
						}
						labelHidden
					/>
				)}
				{query ? (
					<>
						<div
							className={`mobile-filters ${styles['mobile-filters']}`}
						>
							<div
								className={`filter-button-wrapper ${styles['filter-button-wrapper']}`}
							>
								<Button
									label='Filters Menu'
									variant='secondaryGray'
									size='medium'
									className={`filter-button ${styles['filter-button']}`}
									endIcon={{ def: faSlidersSimple }}
									onClick={() =>
										setIsFilterOverlayOpen(true)
									}
								>
									Filters
								</Button>
								{!!selectedFilter &&
								!isDefaultFilter ? (
									<span
										aria-live='polite'
										aria-relevant='all'
										aria-atomic
										className={`selected-filters-count-badge ${styles['selected-filters-count-badge']}`}
									>
										1
										<span className='sr-only'>
											filter selected
										</span>
									</span>
								) : (
									<span
										className='sr-only'
										aria-live='polite'
										aria-relevant='all'
										aria-atomic
									>
										No filters selected
									</span>
								)}
							</div>
							<SearchFilterBarInfo
								selectedFilter={selectedFilter}
								isDefaultFilter={isDefaultFilter}
								mobileVariant
							/>
						</div>
						<div
							className={`desktop-filters ${styles['desktop-filters']}`}
						>
							<SearchFilterBarInfo
								selectedFilter={selectedFilter}
								isDefaultFilter={isDefaultFilter}
							/>
							<RadioGroup
								sizeVariant='md'
								variant='button'
								groupName='search-filters-desktop'
								onChange={(e) =>
									handleFilterButtonChange(
										(e.target as HTMLInputElement)
											?.value,
									)
								}
							>
								{filterButtons?.map((item) => (
									<RadioButton
										sizeVariant='md'
										variant='button'
										buttonStartIcon={item?.icon}
										label={`${item.label}${
											item.count !== undefined
												? ` (${item.count})`
												: ''
										}`}
										id={`${item.name}-desktop`}
										value={item.name}
										key={item.name}
										checked={
											selectedFilter?.name ===
											item.name
										}
									/>
								))}
							</RadioGroup>
						</div>
						<FilterOverlay
							isOpen={isFilterOverlayOpen}
							setIsOpen={setIsFilterOverlayOpen}
						>
							<div
								className={`filter-overlay ${styles['filter-overlay']}`}
							>
								<RadioGroup
									sizeVariant='md'
									groupName='search-filters-mobile'
									onChange={(e) =>
										handleFilterButtonChange(
											(
												e.target as HTMLInputElement
											)?.value,
										)
									}
								>
									{filterButtons?.map((item) => (
										<RadioButton
											className={`filter-item ${styles['filter-item']}`}
											sizeVariant='lg'
											label={`${item.label}${
												item.count !== undefined
													? ` (${item.count})`
													: ''
											}`}
											id={`${item.name}-mobile`}
											value={item.name}
											key={item.name}
											checked={
												selectedFilter?.name ===
												item.name
											}
										/>
									))}
								</RadioGroup>
								<Button
									className={`apply-btn ${styles['apply-btn']}`}
									size='large'
									startIcon={{
										def: faCheck,
									}}
									onClick={() =>
										setIsFilterOverlayOpen(false)
									}
								>
									Apply
								</Button>
							</div>
						</FilterOverlay>
					</>
				) : (
					<Text
						as='span'
						variant='bodyMd'
						weight='regular'
					>
						Enter a search query above to find results.
					</Text>
				)}
			</div>
		</ErrorBoundary>
	);
};

export default SearchFilterBar;
