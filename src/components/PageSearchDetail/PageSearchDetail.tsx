import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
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
import styles from './PageSearchDetail.module.css';
import { Text } from '../Text';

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
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * Displays a list of search results with optional filter bar and pagination
 *
 * CSS Variables:
 * - `--search-detail-container-type-override`: Sets the container type of the slides div
 * - `--search-detail-container-name-override`: Sets the container name of the slides div
 * - `--search-detail-padding-inline-override`: Sets the inline padding of the slides div
 * - `--search-detail-max-width-override`: Sets the max width of the slides div
 */
const PageSearchDetail = forwardRef<
	HTMLDivElement,
	PageSearchDetailProps
>(function PageSearchDetail(
	{
		title = 'Search Results',
		filterBarProps,
		paginationProps,
		slides,
		className = '',
		...otherProps
	},
	ref,
) {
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
							{slides.map((slide) => (
								<SearchResultSlide
									key={
										slide?.link?.url || slide?.title
									}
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
});

export default PageSearchDetail;
