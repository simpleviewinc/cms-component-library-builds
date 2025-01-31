import React, {
	Children,
	cloneElement,
	forwardRef,
	isValidElement,
} from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithChildren } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Pagination, { PaginationProps } from '../Pagination/Pagination';
import styles from './PaginatedSlides.module.css';

export type PaginatedSlidesProps = {
	/**
	 * Callback function that runs when a page change is requested
	 */
	onPageChange?: (targetPage: number) => void;
	/**
	 * Sets the `aria-label` attribute on the `Pagination` component
	 */
	paginationAriaLabel?: string;
	/**
	 * Override the default behavior of hiding `Pagination` if there is only one page
	 */
	alwaysShowPagination?: boolean;
} & SVComponentWithChildren &
	Omit<PaginationProps, 'aria-label' | 'handleClick'> &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The `PaginatedSlides` component renders children and pagination controls.
 *
 * CSS Variables:
 * - `--paginated-slides-pagination-gap`: gap between the slides and pagination
 * - `--paginated-slides-slides-gap`: gap between the slides
 */
const PaginatedSlides = forwardRef<
	HTMLDivElement,
	PaginatedSlidesProps
>(function PaginatedSlides(
	{
		className = '',
		children,
		currentPage = 1,
		totalPages = 1,
		onPageChange,
		paginationAriaLabel,
		alwaysShowPagination = false,
		...otherProps
	},
	ref,
) {
	const classes = getClasses({
		classes: ['paginated-slides', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='PaginatedSlides'>
			<section
				ref={ref}
				className={classes}
				{...otherProps}
			>
				<div className={`${styles['slides-cont']} slides-cont`}>
					{Children.map(children, (child) => {
						if (isValidElement(child)) {
							return cloneElement(
								child as React.ReactElement,
								{
									className: `${
										child.props.className
											? `${child.props.className} `
											: ''
									}${styles.slide} slide`,
								},
							);
						}
						return null;
					})}
				</div>
				<div
					className={`${styles['pagination-cont']} pagination-cont`}
				>
					{(totalPages > 1 || alwaysShowPagination) && (
						<Pagination
							currentPage={currentPage}
							totalPages={totalPages}
							handleClick={onPageChange}
							aria-label={paginationAriaLabel}
						/>
					)}
				</div>
			</section>
		</ErrorBoundary>
	);
});

export default PaginatedSlides;
