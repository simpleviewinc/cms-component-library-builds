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
    onClick: (dir: string) => void;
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
        currentPage = 10,
        totalPages = 20,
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

        function range(size:number, startAt = 0) {
            return [...Array(size).keys()].map(i => i + startAt);
        }

        function getNumbers(current: number, total: number) {
            if (total < 8) return range(total, 1);

            const elipsis = '...';

            // total pages are 8 or more
            let output: (string|number)[] = [];

            if (current <= 3) {
                output = [1, 2, 3, 4, elipsis, total];
            } else if (current >= (total - 3)) {
                output = [1, elipsis, ...range(3, total - 3), total];
            } else if (current >= 4 && current <= (total - 3)) {
                const r = range(3, current - 1);
                output = [1, elipsis, ...r, elipsis, total];
            }
            return output;
        }

        // const example = [1, '...', 2, 3, 4, '...', 8];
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
                <Text
                    as='span'
                    variant='textSm'
                >
                    Pages {currentPage} of {totalPages}
                </Text>
                <Button
                        key={Math.random()}
                        buttonType="button"
                        label="This is a label"
                        size="medium"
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
            <button
            className={styles['previous-button']}
            aria-label='Previous Slide'
            data-btn-direction='prev'
            disabled
            onClick={(e) => {onClick(e);}}
        >
            <Icon
                className={styles['next-icon']}
                name='angle-left'
                appearance='regular'
                widthType='fixed'
                iconSize='sm'
            />
            <Text
                className={styles['button-text']}
                as='span'
                variant='textSm'>Previous</Text>
        </button>

        <div className={styles.numbers}>
            {buttons.map((elem) => {
                const highlight = elem === currentPage;
                console.log("hightlihgt", highlight);
                return (
                    <Button
                        key={Math.random()}
                        buttonType="button"
                        label="Page number"
                        size="medium"
                        variant="secondaryGray"
                        className={elem === currentPage ? styles['current-page'] : ''}
                    >
                        {elem}
                    </Button>
                );
            })}
        </div>
        <button
            className={styles['next-button']}
            aria-label='Next Slide'
            data-btn-direction='next'
            onClick={() => {}}
        >
            <Text
                className={styles['button-text']}
                as='span'
                variant='textSm'>Next</Text>
            <Icon
                className={styles['next-icon']}
                name='angle-right'
                appearance='regular'
                widthType='fixed'
                iconSize='sm'
            />
        </button>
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