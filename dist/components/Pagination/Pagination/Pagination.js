import React from 'react';
import { faAngleLeft, faAngleRight, } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import Button from '../../Button';
import styles from './Pagination.module.css';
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
const Pagination = ({ className = '', currentPage: currentPageArg = 1, totalPages: totalPagesArg = 1, handleClick, ref, ...args }) => {
    var _a, _b, _c;
    const classes = getClasses({
        classes: ['pagination', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const ariaLabel = (args === null || args === void 0 ? void 0 : args['aria-label']) || 'Pagination';
    const sanitizedArgs = { ...args };
    delete sanitizedArgs['aria-label'];
    const elipsis = '…';
    let currentPage = currentPageArg;
    let totalPages = totalPagesArg;
    if (currentPageArg) {
        if (currentPageArg < 1) {
            if (typeof process !== 'undefined' &&
                ((_a = process.env) === null || _a === void 0 ? void 0 : _a.NODE_ENV) !== 'production') {
                // eslint-disable-next-line no-console
                console.warn(`Pagination: Invalid number: ${currentPageArg}. Number must be more than 0`);
            }
            currentPage = 1;
        }
        else if (currentPageArg > totalPages) {
            if (typeof process !== 'undefined' &&
                ((_b = process.env) === null || _b === void 0 ? void 0 : _b.NODE_ENV) !== 'production') {
                // eslint-disable-next-line no-console
                console.warn(`Pagination: Invalid number: ${currentPageArg}. Number must be less than totalPages:${totalPages}`);
            }
            currentPage = totalPages;
        }
    }
    if (totalPagesArg) {
        if (totalPages < 0) {
            if (typeof process !== 'undefined' &&
                ((_c = process.env) === null || _c === void 0 ? void 0 : _c.NODE_ENV) !== 'production') {
                // eslint-disable-next-line no-console
                console.warn(`Pagination: Invalid number: ${totalPagesArg}. Number must not be negative`);
            }
            totalPages = 0;
        }
    }
    function range(size, startAt = 0) {
        return [...Array(size).keys()].map((i) => i + startAt);
    }
    function getNumbers(current, total) {
        if (total < 8)
            return range(total, 1);
        // total pages are 8 or more
        let output = [];
        if (current <= 3) {
            output = [...range(4, 1), elipsis, total];
        }
        else if (current >= total - 2) {
            output = [1, elipsis, ...range(3, total - 3), total];
        }
        else if (current >= 4 && current <= total - 3) {
            const nums = range(3, current - 1);
            output = [1, elipsis, ...nums, elipsis, total];
        }
        return output;
    }
    const buttons = getNumbers(currentPage, totalPages).map((elem, index) => ({ id: index, value: elem }));
    const variantSmall = (React.createElement("nav", { className: styles['variant-small'], "aria-label": `${ariaLabel}` },
        React.createElement(Button, { label: 'Previous', size: 'medium', variant: 'secondaryGray', disabled: currentPage <= 1 || totalPages <= 1, startIcon: {
                def: faAngleLeft,
            }, onClick: () => handleClick === null || handleClick === void 0 ? void 0 : handleClick(currentPage - 1) }),
        React.createElement(Text, { as: 'span', variant: 'textSm' },
            "Page ",
            currentPage,
            " of ",
            totalPages),
        React.createElement(Button, { label: 'Next', size: 'medium', variant: 'secondaryGray', disabled: totalPages === currentPage || totalPages <= 1, endIcon: {
                def: faAngleRight,
            }, onClick: () => handleClick === null || handleClick === void 0 ? void 0 : handleClick(currentPage + 1) })));
    const variantLarge = (React.createElement("nav", { className: styles['variant-large'], "aria-label": `${ariaLabel}` },
        React.createElement(Button, { label: 'Previous', size: 'medium', variant: 'linkGray', disabled: currentPage <= 1 || totalPages <= 1, startIcon: {
                def: faAngleLeft,
            }, onClick: () => handleClick === null || handleClick === void 0 ? void 0 : handleClick(currentPage - 1) }, "Previous"),
        React.createElement("ul", { className: styles.numbers }, buttons.map((elem) => {
            const isElipsis = elem.value === elipsis;
            const isCurrentPage = elem.value === currentPage ||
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
            let label = `page ${elem.value}`;
            if (elem.value === 1) {
                label += ' - first page';
            }
            else if (elem.value === totalPages) {
                label += ' - last page';
            }
            if (isElipsis) {
                return (React.createElement("li", { key: elem.id },
                    React.createElement(Text, { className: elipsisClass, key: elem.id, as: 'span', variant: 'textSm' }, elipsis)));
            }
            return (React.createElement("li", { key: elem.id },
                React.createElement(Button, { label: label, size: 'medium', variant: 'secondaryGray', className: buttonClasses, onClick: (e) => {
                        const target = e.target;
                        if (currentPage ===
                            Number(target.textContent)) {
                            return;
                        }
                        handleClick === null || handleClick === void 0 ? void 0 : handleClick(Number(target.textContent));
                    }, ...(isCurrentPage
                        ? { 'aria-current': 'page' }
                        : null) }, elem.value)));
        })),
        React.createElement(Button, { label: 'Next', size: 'medium', variant: 'linkGray', disabled: totalPages === currentPage || totalPages <= 1, endIcon: {
                def: faAngleRight,
            }, onClick: () => handleClick === null || handleClick === void 0 ? void 0 : handleClick(currentPage + 1) }, "Next")));
    return (React.createElement(ErrorBoundary, { name: 'Pagination' },
        React.createElement("div", { ref: ref, className: classes, ...sanitizedArgs },
            variantSmall,
            variantLarge)));
};
export default Pagination;
