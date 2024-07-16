import React, { forwardRef } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { SVComponent } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import styles from './Pagination.module.css';
import Icon from '../../Icon';
import { Text } from '../../Text';
import Button from '../../Button';

// TODO: Delete `aria-label` and `sanitizedArgs` if not needed
// TODO: Swap `SVComponent` with `SVComponentWithChildren` if needed
// TODO: Delete all `TODO` comments in file.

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
    onClick: (target: number) => void;
    /**
     * Aria label attribute for screen readers
     */
    'aria-label'?: string;
} & SVComponent &
    React.HtmlHTMLAttributes<HTMLDivElement>;

// TODO: Describe the component below. This description acts as Storybook documentation.
/*
 *
 */
const Pagination = forwardRef<HTMLDivElement, PaginationProps>(
    function Pagination({
        className = '',
        currentPage = 1,
        totalPages = 8,
        onClick,
        ...props
    }, forwardedRef) {
        const classes = getClasses({
            classes: ['pagination', ...className.trim().split(' ')],
            cssModules: [styles],
        });

        const ariaLabel = props?.['aria-label'];
        const sanitizedArgs = { ...props };
        delete sanitizedArgs['aria-label'];
        const elipsis = '…';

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

        const buttons: (string|number)[] = getNumbers(currentPage, totalPages);

        const variantSmall = (
            <div className={styles['variant-small']}>
                <Button
                    key={Math.random()}
                    buttonType="button"
                    label="This is a label"
                    size="medium"
                    variant="secondaryGray"
                    startIcon={{
                        name: 'angle-left',
                        appearance: 'solid'
                    }}
                  />
                <Text as='span' variant='textSm'>
                    Pages {currentPage} of {totalPages}
                </Text>
                <Button
                    key={Math.random()}
                    buttonType="button"
                    label="This is a label"
                    size="large"
                    variant="secondaryGray"
                    endIcon={{
                        name: 'angle-right',
                        appearance: 'solid'
                    }}
                />
            </div>
        );

        const variantLarge = (
            <div className={styles['variant-large']}>
                <Button
                    buttonType="button"
                    label="Prev"
                    size="medium"
                    variant="linkGray"
                    disabled={currentPage === 1}
                    startIcon={{
                        name: 'angle-left',
                        appearance: 'solid'
                    }}
                    onClick={(e) => {
                        console.log(currentPage - 1);
                        onClick(currentPage - 1);
                    }}
                >
                    Previous
                </Button>

                <div className={styles.numbers}>
                    {buttons.map((elem) => {
                        const isElipsis = elem === elipsis;
                        const highlightClass = elem === currentPage ? styles['current-page'] : '';

                        return (
                            <Button
                                key={Math.random()}
                                buttonType="button"
                                size="large"
                                variant="secondaryGray"
                                className={highlightClass}
                                onClick={(e) => {
                                    const target = e.target as HTMLElement;
                                    onClick(Number(target.textContent));
                                }}
                            >
                                {elem}
                            </Button>
                        );
                    })}
                </div>

                <Button
                    buttonType="button"
                    label="Prev"
                    size="medium"
                    variant="linkGray"
                    disabled={totalPages === currentPage}
                    endIcon={{
                        name: 'angle-right',
                        appearance: 'solid'
                    }}
                    onClick={(e) => {
                        console.log(currentPage + 1);
                        onClick(currentPage + 1);
                    }}
                >
                    Next
                </Button>
            </div>
        );

        return (
            <ErrorBoundary name='Pagination'>
				<div
					ref={forwardedRef}
					className={classes}
					{...props}
				>
                    {variantSmall}
                    {variantLarge}
                </div>
            </ErrorBoundary>
        );
    },
);

export default Pagination;