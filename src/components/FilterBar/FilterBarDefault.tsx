import React, { forwardRef, useState } from 'react';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import type { LEOFilter } from '../LEOFilters';
import Button from '../Button';
import FilterTag from '../FilterTag';
import LEOFilters from '../LEOFilters';
import styles from './FilterBar.module.css';

export type FilterBarPageTypes = 'listings' | 'events' | 'offers';

export type SelectedFiltersTypes = {
	id: string;
	label: string;
	subId?: string;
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
	 * The full filter set to display.
	 */
	filters: LEOFilter[];
	/**
	 * An array of the selected filters to display as tags.
	 */
	selectedFilters: SelectedFiltersTypes[] | [];
	/**
	 * Function to handle clearing all filters
	 */
	onFiltersClear?: () => void;
	/**
	 * Function to handle clearing all filters
	 */
	onFilterRemove?: (id: string, subid?: string) => void;
	/**
	 * React state setter for the filter overlay visibility.
	 */
	setFilterOverlayOpen: React.Dispatch<React.SetStateAction<boolean>>;
	/**
	 * Will display the Book Direct variant, only if the `pageType` is also set to `listing`.
	 */
	useBookDirect: boolean;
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
		filters,
		onFiltersClear,
		onFilterRemove,
		setFilterOverlayOpen,
		useBookDirect,
		className = '',
		...args
	},
	ref,
) {
	const [searchKey, setSearchKey] = useState(Math.random);
	const [guestCountKey, setGuestCountKey] = useState(Math.random);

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

	const hasSearch =
		filters &&
		filters.some((filter) => filter.uiControl === 'search');

	const hasGuestdropdown =
		filters &&
		filters.some((filter) => filter.uiControl === 'guestdropdown');

	const handleRemoveFilter = (id: string, subid?: string) => {
		onFilterRemove?.(id, subid);
		requestAnimationFrame(() => {
			setSearchKey(Math.random());
		});
	};

	const handleClearFilters = () => {
		onFiltersClear?.();
		requestAnimationFrame(() => {
			setSearchKey(Math.random());
			setGuestCountKey(Math.random());
		});
	};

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
								size='medium'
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
									{selectedFilters.length}
									<span className='sr-only'>
										filters selected
									</span>
								</span>
							)}
						</div>
						{hasSearch && (
							<LEOFilters
								className={styles['search-filter']}
								key={searchKey}
								filters={[
									filters.find(
										(filter) =>
											filter.uiControl ===
											'search',
									),
								]}
							/>
						)}
						{pageType === 'listings' &&
							useBookDirect === true &&
							hasGuestdropdown && (
								<LEOFilters
									key={guestCountKey}
									filters={[
										filters.find(
											(filter) =>
												filter?.uiControl ===
												'guestdropdown',
										),
									]}
									className={
										styles['guest-dropdown-filter']
									}
								/>
							)}
					</div>
				</div>
				<span className={styles['search-result-string']}>
					Showing{' '}
					<span className={styles.count}>{resultCount}</span>{' '}
					{resultCount === 1 ? 'result' : 'results'}
				</span>
			</div>
			<div className={styles['selected-filters']}>
				{selectedFilters.length > 0 && (
					<>
						{selectedFilters.map((filter) => (
							<FilterTag
								key={
									filter.subId
										? `${filter.id}-${filter.subId}`
										: filter.id
								}
								id={`filter-tag-${
									filter.subId
										? `${filter.id}-${filter.subId}`
										: filter.id
								}`}
								title={filter.label}
								size='lg'
								variant='brand'
								onClick={() =>
									handleRemoveFilter(
										filter.id,
										filter.subId,
									)
								}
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
