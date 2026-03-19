import React, { Children, cloneElement, isValidElement } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Pagination, { PaginationProps } from '../Pagination/Pagination';
import styles from './PaginatedSlides.module.css';

export type PaginatedSlidesProps = {
	/**
	 * Callback function that runs when a page change is requested
	 */
	onPageChange?: (targetPage: number) => void;
	/**
	 * Sets the `aria-label` attribute on the `Pagination` component (See `Pagination` component for default value)
	 */
	paginationAriaLabel?: string;
	/**
	 * Override the default behavior of hiding `Pagination` if there is only one page
	 */
	alwaysShowPagination?: boolean;
	/**
	 * Sets the `aria-label` attribute on the `PaginatedSlides` component
	 */
	'aria-label'?: string;
} & SVComponentWithChildrenAndRef<'section'> &
	Omit<PaginationProps, 'aria-label' | 'handleClick'>;

/**
 * The `PaginatedSlides` component renders children and pagination controls.
 *
 * CSS Variables:
 * - `--paginated-slides-pagination-gap`: gap between the slides and pagination
 * - `--paginated-slides-slides-gap`: gap between the slides
 * - `--paginated-slides-max-width`: max width of the container
 * - `--paginated-slides-max-slide-width`: max width of the slides
 * - `--paginated-slides-max-pagination-width`: max width of the pagination controls
 */
const PaginatedSlides = ({
	className = '',
	children,
	currentPage = 1,
	totalPages = 1,
	onPageChange,
	paginationAriaLabel,
	alwaysShowPagination = false,
	ref,
	...otherProps
}: PaginatedSlidesProps) => {
	const classes = getClasses({
		classes: ['paginated-slides', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	const ariaLabel = otherProps['aria-label'] || 'Paginated List';
	const sanitizedArgs = { ...otherProps };
	delete sanitizedArgs['aria-label'];

	return (
		<ErrorBoundary name='PaginatedSlides'>
			<section
				ref={ref}
				className={classes}
				aria-label={ariaLabel}
				{...sanitizedArgs}
			>
				<div className={`${styles['slides-cont']} slides-cont`}>
					{Children.map(children, (child) => {
						if (
							isValidElement<{ className?: string }>(
								child,
							)
						) {
							return cloneElement(child, {
								className: `${
									child.props.className
										? `${child.props.className} `
										: ''
								}${styles.slide} slide`,
							});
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
};

export default PaginatedSlides;
