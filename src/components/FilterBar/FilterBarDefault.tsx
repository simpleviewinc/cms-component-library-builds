import React, { forwardRef, useEffect, useState } from 'react';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Button from '../Button';
import SearchInput from '../SearchInput';
import FilterTag from '../FilterTag';
import FilterBarBookDirect from './FilterBarBookDirect';
import styles from './FilterBar.module.css';

export type FilterBarPageTypes = 'listings' | 'events' | 'offers';

export type FiltersTypes = {
	id: string;
	label: string;
};

export type FilterBarDefaultProps = {
	/**
	 * Determines which filters to display.
	 */
	pageType: FilterBarPageTypes;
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
	 * React state setter for the filter overlay visibility.
	 */
	setFilterOverlayOpen: React.Dispatch<React.SetStateAction<boolean>>;
	/**
	 * Will display the Book Direct variant, only if the `pageType` is also set to `listing`.
	 */
	useBookDirect: boolean;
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
	 * React state setter for the gues count if using the Book Direct variant.
	 */
	onGuestCountChange?: (target: number) => void;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

const FilterBarDefault = forwardRef<
	HTMLDivElement,
	FilterBarDefaultProps
>(function FilterBar(
	{
		pageType,
		resultCount: count,
		selectedFilters,
		setSelectedFilters,
		setFilterOverlayOpen,
		useBookDirect,
		startDate,
		endDate,
		setStartDate,
		setEndDate,
		guestCount,
		onGuestCountChange,
		className = '',
		...args
	},
	ref,
) {
	const classes = getClasses({
		classes: [
			'default',
			selectedFilters.length > 0 ? 'active-filters' : '',
			pageType === 'listings' && useBookDirect === true
				? 'book-direct'
				: '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});
	let resultCount = Math.floor(count);
	if (count < 0) {
		resultCount = 0;
	}

	if (process.env.NODE_ENV !== 'production') {
		if (count < 0) {
			// eslint-disable-next-line no-console
			console.warn(
				`resultCount cannot be a negative number. It has been set to ${resultCount}.`,
			);
		}
	}

	const [searchFilterValue, setSearchFilterValue] =
		useState<string>('');
	const [badgeCountValue, setBadgeCountValue] = useState<
		number | undefined
	>(selectedFilters.length);

	const handleSearchInputChange = (
		event: React.ChangeEvent<HTMLInputElement>,
	) => {
		setSearchFilterValue(event.target.value);

		const existingFilterIndex = selectedFilters.findIndex(
			(filter) => filter.id === 'search-filter-input',
		);
		// Handle existing search filters
		if (existingFilterIndex !== -1) {
			setSelectedFilters((prevFilters) => {
				const updatedFilters = [...prevFilters];

				// Remove the search filter if the value is ''
				if (event.target.value === '') {
					return updatedFilters.filter(
						(filter) => filter.id !== 'search-filter-input',
					);
				}
				// Update existing search filter label
				updatedFilters[existingFilterIndex] = {
					...updatedFilters[existingFilterIndex],
					label: event.target.value,
				};
				return updatedFilters;
			});
		} else {
			// If the search filter doesn't exist, add new filter object
			setSelectedFilters((prevFilters) => [
				...prevFilters,
				{
					id: 'search-filter-input',
					label: event.target.value,
				},
			]);
		}
	};

	const handleRemoveFilter = (id: string) => {
		setSelectedFilters((prevFilters) => {
			// Check if the removed filter is 'search-filter-input'
			const isSearchFilter = id === 'search-filter-input';

			// Remove the filter from the array
			const updatedFilters = prevFilters.filter(
				(filter) => filter.id !== id,
			);

			// If the removed filter is 'search-filter-input', clear the search input value
			if (isSearchFilter) {
				setSearchFilterValue('');
			}
			return updatedFilters;
		});
	};

	const handleClearFilters = () => {
		setSelectedFilters([]);
		setSearchFilterValue('');
	};

	const matchingSearchResultsString = () => {
		if (resultCount === 1) {
			// returns grammar for singular result
			return `${pageType.charAt(0).toUpperCase()}${pageType
				.slice(1, -1)
				.toLowerCase()} matches`;
		}
		return `${pageType.charAt(0).toUpperCase()}${pageType
			.slice(1)
			.toLowerCase()} match`;
	};

	useEffect(() => {
		if (selectedFilters.length > 0) {
			setBadgeCountValue(selectedFilters.length);
		} else {
			setBadgeCountValue(undefined);
		}
	}, [selectedFilters]);

	return (
		<div
			ref={ref}
			className={classes}
			{...args}
		>
			<div className={styles.header}>
				<div className={styles['controls-wrapper']}>
					<div className={styles.controls}>
						<div
							className={styles['filter-button-wrapper']}
						>
							<Button
								className={styles['filter-button']}
								onClick={() =>
									setFilterOverlayOpen(true)
								}
								aria-label={`Open Filter Modal. ${
									selectedFilters.length > 0
										? `${selectedFilters.length} filters selected`
										: 'No filters selected'
								}`}
								tabIndex={0}
								onKeyDown={(event) =>
									(event.key === 'Enter' ||
										event.key === 'Space') &&
									setFilterOverlayOpen(true)
								}
								size='large'
								variant='secondaryGray'
								endIcon={{ name: 'sliders-simple' }}
							>
								Filters
							</Button>
							{selectedFilters.length < 1 && (
								<span
									className='sr-only'
									aria-live='polite'
									aria-relevant='all'
									aria-atomic
								>
									No filters selected
								</span>
							)}
							{selectedFilters.length >= 1 && (
								<span
									aria-live='polite'
									aria-relevant='all'
									aria-atomic
									className={
										styles[
											'selected-filters-count-badge'
										]
									}
								>
									{badgeCountValue}
									<span className='sr-only'>
										filters selected
									</span>
								</span>
							)}
						</div>
						<SearchInput
							className={styles['search-filter']}
							label='filter listings by search'
							name='leo-search-filter'
							placeholder='Search...'
							value={searchFilterValue}
							onChange={(e) => {
								handleSearchInputChange(e);
							}}
							labelHidden
						/>
					</div>
					{pageType === 'listings' &&
						useBookDirect === true && (
							<FilterBarBookDirect
								className={styles['book-direct-filter']}
								startDate={startDate}
								endDate={endDate}
								setStartDate={setStartDate}
								setEndDate={setEndDate}
								guestCount={guestCount}
								onGuestCountChange={onGuestCountChange}
							/>
						)}
				</div>
				<span className={styles['search-result-string']}>
					{selectedFilters.length > 0 ? (
						<>
							<span className={styles.count}>
								{resultCount}
							</span>{' '}
							{matchingSearchResultsString()} your filters
						</>
					) : (
						<>
							Showing{' '}
							<span className={styles.count}>
								{resultCount}
							</span>{' '}
							{resultCount === 1 ? 'result' : 'results'}
						</>
					)}
				</span>
			</div>
			<div className={styles['selected-filters']}>
				{selectedFilters.length > 0 && (
					<>
						{selectedFilters.map((filter) => (
							<FilterTag
								key={filter.id}
								id={`filter-tag-${filter.id}`}
								title={filter.label}
								size='lg'
								variant='brand'
								onClick={() => {
									handleRemoveFilter(filter.id);
								}}
							/>
						))}
						<Button
							size='medium'
							variant='linkGray'
							endIcon={{
								name: 'trash-can',
								widthType: 'inherit',
								appearance: 'light',
							}}
							onClick={handleClearFilters}
						>
							Clear All
						</Button>
					</>
				)}
			</div>
		</div>
	);
});

export default FilterBarDefault;
