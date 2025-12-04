import React, {
	forwardRef,
	useCallback,
	useEffect,
	useState,
} from 'react';
import { debounce } from 'lodash';
import {
	faCheck,
	faSlidersSimple,
} from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { IconProps } from '../Icon';
import SearchInput from '../SearchInput';
import { Text } from '../Text';
import Button from '../Button';
import FilterOverlay from '../FilterOverlay';
import RadioGroup from '../RadioGroup';
import RadioButton from '../RadioButton';
import styles from './SearchFilterBar.module.css';

export type SearchFilterBarFilterButton = {
	/**
	 * Programmatic name
	 */
	name: string;
	/**
	 * User-friendly label
	 */
	label: string;
	/**
	 * Icon
	 */
	icon?: Omit<IconProps, 'iconSize' | 'customSize' | 'widthType'>;
	/**
	 * Results count
	 */
	count?: number;
};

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
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The Search Filter Bar adds user controls and filters to the search results page
 */
const SearchFilterBar = forwardRef<
	HTMLDivElement,
	SearchFilterBarProps
>(function SearchFilterBar(
	{
		filterButtons,
		selectedFilterButton,
		defaultFilterButton = 'all',
		onFilterButtonChange,
		query,
		onQueryChange,
		className = '',
		...otherProps
	},
	ref,
) {
	const defaultFilter = useCallback(() => {
		return (
			filterButtons?.find(
				({ name }) => name === defaultFilterButton,
			) || undefined
		);
	}, [defaultFilterButton, filterButtons]);

	const [isFilterOverlayOpen, setIsFilterOverlayOpen] =
		useState(false);

	const [selectedFilter, setSelectedFilter] = useState<
		SearchFilterBarFilterButton | undefined
	>(
		selectedFilterButton
			? filterButtons?.find(
					({ name }) => name === selectedFilterButton,
			  ) ||
					defaultFilter() ||
					undefined
			: defaultFilter(),
	);

	const classes = getClasses({
		classes: [
			'search-filter-bar',
			!!selectedFilter &&
			selectedFilter.name !== defaultFilter()?.name
				? 'active-controls'
				: '',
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
		if (!!defaultFilterButton && !defaultFilter()?.name) {
			console.warn(
				`\`SearchFilterBar\`: Invalid \`defaultFilterButton\` prop, cannot find \`filterButton\` with \`name\` "${selectedFilterButton}".`,
			);
		}
		/* eslint-enable no-console */
	}

	function handleFilterButtonChange(val: string) {
		setSelectedFilter(
			filterButtons?.find(({ name }) => name === val) ||
				defaultFilter() ||
				undefined,
		);
		onFilterButtonChange?.(val);
	}

	useEffect(() => {
		if (selectedFilterButton) {
			setSelectedFilter(
				filterButtons?.find(
					({ name }) => name === selectedFilterButton,
				) || defaultFilter(),
			);
		}
	}, [filterButtons, defaultFilter, selectedFilterButton]);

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
							onClick={() => setIsFilterOverlayOpen(true)}
						>
							Filters
						</Button>
						{!!selectedFilter &&
						selectedFilter?.name !==
							defaultFilter()?.name ? (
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
					<Text
						as='span'
						variant='bodyMd'
						weight='regular'
					>
						<Text
							as='span'
							variant='bodyMd'
							weight='bold'
						>
							{selectedFilter?.count}
						</Text>{' '}
						results
						{!!selectedFilter &&
							selectedFilter.name !==
								defaultFilter()?.name &&
							` in ${selectedFilter.label}`}
					</Text>
				</div>
				<div
					className={`desktop-filters ${styles['desktop-filters']}`}
				>
					<Text
						as='span'
						variant='bodyMd'
						weight='regular'
					>
						<Text
							as='span'
							variant='bodyMd'
							weight='bold'
						>
							{selectedFilter?.count}
						</Text>{' '}
						results
						{!!selectedFilter &&
							selectedFilter.name !==
								defaultFilter()?.name &&
							` in ${selectedFilter.label}`}
						. Filter by using the buttons below.
					</Text>
					<RadioGroup
						sizeVariant='md'
						variant='button'
						groupName='search-filters-desktop'
						onChange={(e) =>
							handleFilterButtonChange(
								(e.target as HTMLInputElement)?.value,
							)
						}
					>
						{filterButtons?.map((item) => (
							<RadioButton
								sizeVariant='md'
								variant='button'
								buttonStartIcon={item?.icon}
								label={`${item.label}${
									!!item.count && ` (${item.count})`
								}`}
								id={`${item.name}-desktop`}
								value={item.name}
								key={item.name}
								checked={
									selectedFilter?.name === item.name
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
									(e.target as HTMLInputElement)
										?.value,
								)
							}
						>
							{filterButtons?.map((item) => (
								<RadioButton
									className={`filter-item ${styles['filter-item']}`}
									sizeVariant='lg'
									label={`${item.label}${
										!!item.count &&
										` (${item.count})`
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
			</div>
		</ErrorBoundary>
	);
});

export default SearchFilterBar;
