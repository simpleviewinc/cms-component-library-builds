import React, { forwardRef } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { SVComponent } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import styles from './Pagination.module.css';
import { Text } from '../../Text';
import Button from '../../Button';

export type PaginationProps = {
    /**
	 * The current page to highlight
	 */
    currentPage?: number,
    /**
	 * Total number of pages that will appear in the pagination component
	 */
    totalPages?: number,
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

/*
 * The pagination component is used to add previous, next, and page number buttons to be able to navigate data such as LEO listings.
 * This component does not house logic and is just a navigaton piece with a function that will return either a relating number depending on the button clicked.
 */
const Pagination = forwardRef<HTMLDivElement, PaginationProps>(
    function Pagination({
        className = '',
        currentPage = 1,
        totalPages = 1,
        handleClick,
        ...args
    }, ref) {
        const classes = getClasses({
            classes: ['pagination', ...className.trim().split(' ')],
            cssModules: [styles],
        });

		const sanitizedArgs = { ...args };
		delete sanitizedArgs['aria-label'];
        const elipsis = '…';
        let currentPageNumber: number = currentPage;

        if (currentPage) {
            if (currentPage < 1) {
                if (
					typeof process !== 'undefined' &&
					process.env?.NODE_ENV !== 'production'
				) {
					// eslint-disable-next-line no-console
					console.warn(
						`Pagination: Invalid number: ${currentPage}. Number must be more than 0`,
					);
				}
                currentPageNumber = 1;
            } else if (currentPage > totalPages) {
                if (
					typeof process !== 'undefined' &&
					process.env?.NODE_ENV !== 'production'
				) {
					// eslint-disable-next-line no-console
					console.warn(
						`Pagination: Invalid number: ${currentPage}. Number must be less than totalPages:${totalPages}`,
					);
				}
                currentPageNumber = totalPages;
            }
		}

        function range(size:number, startAt = 0) {
            return [...Array(size).keys()].map(i => i + startAt);
        }

        function getNumbers(current: number, total: number) {
            if (total < 8) return range(total, 1);

            // total pages are 8 or more
            let output: (string|number)[] = [];

            if (current <= 3) {
                output = [...range(4, 1), elipsis, total];
            } else if (current >= (total - 3)) {
                output = [1, elipsis, ...range(3, total - 3), total];
            } else if (current >= 4 && current <= (total - 3)) {
                const nums = range(3, current - 1);
                output = [1, elipsis, ...nums, elipsis, total];
            }
            return output;
        }

        const buttons: (string|number)[] = getNumbers(currentPageNumber, totalPages);

        const variantSmall = (
            <div className={styles['variant-small']} >
                <Button
                    key='pagination-previous'
                    buttonType="button"
                    label="Previous"
                    size="medium"
                    variant="secondaryGray"
                    disabled={currentPageNumber === 1}
                    startIcon={{
                        name: 'angle-left',
                        appearance: 'solid'
                    }}
                    onClick={() => handleClick?.(currentPageNumber - 1)}
                  />
                <Text as='span' variant='textSm'>
                    Pages {currentPageNumber} of {totalPages}
                </Text>
                <Button
                    key='pagination-next'
                    buttonType="button"
                    label="Next"
                    size="medium"
                    variant="secondaryGray"
                    disabled={totalPages === currentPageNumber}
                    endIcon={{
                        name: 'angle-right',
                        appearance: 'solid'
                    }}
                    onClick={() => handleClick?.(currentPageNumber + 1)}
                />
            </div>
        );

        const variantLarge = (
            <div className={styles['variant-large']}>
                <Button
                    key='pagination-previous'
                    buttonType="button"
                    label="Previous"
                    size="medium"
                    variant="linkGray"
                    disabled={currentPageNumber === 1}
                    startIcon={{
                        name: 'angle-left',
                        appearance: 'solid'
                    }}
                    onClick={() => handleClick?.(currentPageNumber - 1)}
                >
                    Previous
                </Button>

                <div className={styles.numbers}>
                    {buttons.map((elem) => {
                        const isElipsis = elem === elipsis;
                        const highlightClass = elem === currentPageNumber ? styles['current-page'] : '';
                        const elipsisClass = isElipsis ? styles.elipsis : '';
                        const buttonClasses = [styles['page-buttons'], highlightClass].filter(e => e).join(' ');

                        return (
                            // eslint-disable-next-line react/jsx-no-useless-fragment
                            <>
                                {isElipsis ?
                                    <Text
                                        className={elipsisClass}
                                        key={Math.random()}
                                        as='span'
                                        variant='textSm'>{elipsis}
                                    </Text>
                                :
                                    <Button
                                        key={Math.random()}
                                        buttonType="button"
                                        label={`Pages ${elem as string}`}
                                        size="medium"
                                        variant="secondaryGray"
                                        className={buttonClasses}
                                        disabled={
                                            (elem === 1 && currentPage === 1) ||
                                            (elem === totalPages && currentPage === totalPages)
                                          }
                                        onClick={(e) => {
                                            const target = e.target as HTMLElement;
                                            handleClick?.(Number(target.textContent));
                                        }}>
                                        {elem}
                                    </Button>
                                }
                            </>
                        );
                        })
                    }
                </div>

                <Button
                    key='pagination-next'
                    buttonType="button"
                    label="Next"
                    size="medium"
                    variant="linkGray"
                    disabled={totalPages === currentPageNumber}
                    endIcon={{
                        name: 'angle-right',
                        appearance: 'solid'
                    }}
                    onClick={() => handleClick?.(currentPageNumber + 1)}
                >
                    Next
                </Button>
            </div>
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