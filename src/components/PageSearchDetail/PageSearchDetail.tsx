import React from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithRef } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import SearchFilterBar, {
	SearchFilterBarProps,
} from '../SearchFilterBar';
import SearchResultSlide, {
	SearchResultSlideProps,
} from '../SearchResultSlide';
import PaginatedSlides, {
	PaginatedSlidesProps,
} from '../PaginatedSlides';
import { Text } from '../Text';
import styles from './PageSearchDetail.module.css';

export type PageSearchDetailProps = {
	/**
	 * Sets the title of the page
	 */
	title?: string;
	/**
	 * Settings for the Search Filter Bar
	 */
	filterBarProps?: SearchFilterBarProps;
	/**
	 * Settings for the Paginated Slides component
	 */
	paginationProps?: Omit<PaginatedSlidesProps, 'children'>;
	/**
	 * Search Results
	 */
	slides?: Omit<SearchResultSlideProps, 'fullwidth'>[];
} & SVComponentWithRef;

/**
 * Displays a list of search results with optional filter bar and pagination
 *
 * CSS Variables:
 * - `--search-detail-container-type-override`: Sets the container type of the slides div
 * - `--search-detail-container-name-override`: Sets the container name of the slides div
 * - `--search-detail-padding-inline-override`: Sets the inline padding of the slides div
 * - `--search-detail-max-width-override`: Sets the max width of the slides div
 */
const PageSearchDetail = ({
	title = 'Search Results',
	filterBarProps,
	paginationProps,
	slides,
	className = '',
	ref,
	...otherProps
}: PageSearchDetailProps) => {
	const classes = getClasses({
		classes: ['page-search-detail', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='PageSearchDetail'>
			<div
				ref={ref}
				className={classes}
				{...otherProps}
			>
				<Text
					className={`title ${styles.title}`}
					as='h1'
					variant='displaySm'
					weight='semibold'
				>
					{title}
				</Text>
				{!!filterBarProps && (
					<div
						className={`filter-bar ${styles['filter-bar']}`}
					>
						<SearchFilterBar {...filterBarProps} />
					</div>
				)}
				{!!slides && (
					<div className={`slides ${styles.slides}`}>
						<PaginatedSlides {...paginationProps}>
							{slides.map((slide, index) => (
								<SearchResultSlide
									key={slide.id || index}
									{...slide}
									fullwidth
								/>
							))}
						</PaginatedSlides>
					</div>
				)}
			</div>
		</ErrorBoundary>
	);
};

export default PageSearchDetail;
