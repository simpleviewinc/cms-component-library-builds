import React, { forwardRef } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { SVComponent } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import Button from '../../Button';
import styles from './Pagination.module.css';

export type PaginationProps = {
	/**
	 * The current page to highlight
	 */
	currentPage?: number;
	/**
	 * Total number of pages that will appear in the pagination component
	 */
	totalPages?: number;
	/**
	 * Function to be called when the previous/next buttons are clicked.
	 */
	handleClick?: (target: number) => void;
	/**
	 * Aria label attribute for screen readers
	 */
	'aria-label'?: string;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The pagination component is used to add previous, next, and page number buttons to be able to navigate data such as LEO listings.
 * This component does not house logic and is just a navigaton piece with a function that will return either a relating number depending on the button clicked.
 * CSS Classes for theming:
 * - `.variant-small`: Target the small variant
 * - `.variant-large`: Target the large variant
 * - `.numbers`: This is the div that holds all the pages buttons
 * - `.page-buttons`: Each page number buttons has this class
 * - `.current-page`: The active page button
 * - `.elipsis`: Target the elipsis spans
 */
const Pagination = forwardRef<HTMLDivElement, PaginationProps>(
	function Pagination(
		{
			className = '',
			currentPage: currentPageArg = 1,
			totalPages: totalPagesArg = 1,
			handleClick,
			...args
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['pagination', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		const ariaLabel = args?.['aria-label'] || 'Pagination';
		const sanitizedArgs = { ...args };
		delete sanitizedArgs['aria-label'];
		const elipsis = '…';
		let currentPage = currentPageArg;
		let totalPages = totalPagesArg;

		if (currentPageArg) {
			if (currentPageArg < 1) {
				if (
					typeof process !== 'undefined' &&
					process.env?.NODE_ENV !== 'production'
				) {
					// eslint-disable-next-line no-console
					console.warn(
						`Pagination: Invalid number: ${currentPageArg}. Number must be more than 0`,
					);
				}
				currentPage = 1;
			} else if (currentPageArg > totalPages) {
				if (
					typeof process !== 'undefined' &&
					process.env?.NODE_ENV !== 'production'
				) {
					// eslint-disable-next-line no-console
					console.warn(
						`Pagination: Invalid number: ${currentPageArg}. Number must be less than totalPages:${totalPages}`,
					);
				}
				currentPage = totalPages;
			}
		}

		if (totalPagesArg) {
			if (totalPages < 0) {
				if (
					typeof process !== 'undefined' &&
					process.env?.NODE_ENV !== 'production'
				) {
					// eslint-disable-next-line no-console
					console.warn(
						`Pagination: Invalid number: ${totalPagesArg}. Number must not be negative`,
					);
				}
				totalPages = 0;
			}
		}

		function range(size: number, startAt = 0) {
			return [...Array(size).keys()].map((i) => i + startAt);
		}

		function getNumbers(current: number, total: number) {
			if (total < 8) return range(total, 1);

			// total pages are 8 or more
			let output: (string | number)[] = [];

			if (current <= 3) {
				output = [...range(4, 1), elipsis, total];
			} else if (current >= total - 3) {
				output = [1, elipsis, ...range(3, total - 3), total];
			} else if (current >= 4 && current <= total - 3) {
				const nums = range(3, current - 1);
				output = [1, elipsis, ...nums, elipsis, total];
			}
			return output;
		}

		const buttons = getNumbers(currentPage, totalPages).map(
			(elem, index) => ({ id: index, value: elem }),
		);

		const variantSmall = (
			<nav
				className={styles['variant-small']}
				aria-label={`${ariaLabel} - mobile`}
			>
				<Button
					buttonType='button'
					label='Previous'
					size='medium'
					variant='secondaryGray'
					disabled={currentPage === 1 || totalPages <= 1}
					startIcon={{
						name: 'angle-left',
						appearance: 'solid',
					}}
					onClick={() => handleClick?.(currentPage - 1)}
				/>
				<Text
					as='span'
					variant='textSm'
				>
					Page {currentPage} of {totalPages}
				</Text>
				<Button
					buttonType='button'
					label='Next'
					size='medium'
					variant='secondaryGray'
					disabled={
						totalPages === currentPage || totalPages <= 1
					}
					endIcon={{
						name: 'angle-right',
						appearance: 'solid',
					}}
					onClick={() => handleClick?.(currentPage + 1)}
				/>
			</nav>
		);

		const variantLarge = (
			<nav
				className={styles['variant-large']}
				aria-label={`${ariaLabel} - desktop`}
			>
				<Button
					buttonType='button'
					label='Previous'
					size='medium'
					variant='linkGray'
					disabled={currentPage === 1 || totalPages <= 1}
					startIcon={{
						name: 'angle-left',
						appearance: 'solid',
					}}
					onClick={() => handleClick?.(currentPage - 1)}
				>
					Previous
				</Button>
				<ul className={styles.numbers}>
					{buttons.map((elem) => {
						const isElipsis = elem.value === elipsis;
						const isCurrentPage =
							elem.value === currentPage ||
							(elem.value === 1 && currentPage < 1);
						const highlightClass = isCurrentPage
							? styles['current-page']
							: '';
						const elipsisClass = isElipsis
							? styles.elipsis
							: '';
						const buttonClasses = [
							styles['page-buttons'],
							highlightClass,
						]
							.filter((e) => e)
							.join(' ');
						let label = `page ${elem.value as string}`;

						if (elem.value === 1) {
							label = 'first page';
						} else if (elem.value === totalPages) {
							label = 'last page';
						}

						if (isElipsis) {
							return (
								<li key={elem.id}>
									<Text
										className={elipsisClass}
										key={elem.id}
										as='span'
										variant='textSm'
									>
										{elipsis}
									</Text>
								</li>
							);
						}
						return (
							<li key={elem.id}>
								<Button
									buttonType='button'
									label={label}
									size='medium'
									variant='secondaryGray'
									className={buttonClasses}
									disabled={
										(elem.value === 1 &&
											currentPage === 1) ||
										(elem.value === totalPages &&
											currentPage === totalPages)
									}
									onClick={(e) => {
										const target =
											e.target as HTMLElement;
										handleClick?.(
											Number(target.textContent),
										);
									}}
									{...(isCurrentPage
										? { 'aria-current': 'page' }
										: null)}
								>
									{elem.value}
								</Button>
							</li>
						);
					})}
				</ul>
				<Button
					buttonType='button'
					label='Next'
					size='medium'
					variant='linkGray'
					disabled={
						totalPages === currentPage || totalPages <= 1
					}
					endIcon={{
						name: 'angle-right',
						appearance: 'solid',
					}}
					onClick={() => handleClick?.(currentPage + 1)}
				>
					Next
				</Button>
			</nav>
		);

		return (
			<ErrorBoundary name='Pagination'>
				<div
					ref={ref}
					className={classes}
					{...sanitizedArgs}
				>
					{variantSmall}
					{variantLarge}
				</div>
			</ErrorBoundary>
		);
	},
);

export default Pagination;
