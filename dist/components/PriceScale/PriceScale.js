import React, { useId } from 'react';
import { getClasses } from '../../lib/componentLib';
import { Text } from '../Text';
import ErrorBoundary from '../ErrorBoundary';
import styles from './PriceScale.module.css';
/**
 * The PriceScale component returns a simple `<span>` tag with five money signs in a row. The specified level determines how many signs are fully opaque.
 */
const PriceScale = ({ level, sign = '$', variant = 'textSm', weight = 'medium', className = '', ref, ...props }) => {
    const classes = getClasses({
        classes: ['price-scale', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    const guid = useId();
    const actualLevel = (() => {
        const consoleWarning = (val) => `Price Scale value must be a whole number between 1 and 5. Got invalid value (${level}); using ${val} instead.`;
        if (level < 1) {
            if (typeof process !== 'undefined' &&
                process.env.NODE_ENV !== 'production') {
                // eslint-disable-next-line no-console
                console.warn(consoleWarning(1));
            }
            return 1;
        }
        if (level > 5) {
            if (typeof process !== 'undefined' &&
                process.env.NODE_ENV !== 'production') {
                // eslint-disable-next-line no-console
                console.warn(consoleWarning(5));
            }
            return 5;
        }
        if (![1, 2, 3, 4, 5].some((num) => num === level)) {
            const roundedLevel = Math.round(level);
            if (typeof process !== 'undefined' &&
                process.env.NODE_ENV !== 'production') {
                // eslint-disable-next-line no-console
                console.warn(consoleWarning(roundedLevel));
            }
            return roundedLevel;
        }
        return level;
    })();
    let iterator = 0;
    const screenReaderText = `Price range: ${actualLevel} out of 5 ${sign}`;
    return (React.createElement(ErrorBoundary, { name: 'PriceScale' },
        React.createElement(Text, { as: 'span', className: classes, variant: variant, weight: weight, ref: ref, role: 'img', "aria-label": screenReaderText, ...props },
            [...new Array(actualLevel)].map(() => {
                iterator++;
                return (React.createElement("span", { key: `${guid}-${iterator}`, className: styles['sign-full'], "aria-hidden": 'true' }, sign));
            }),
            [...new Array(5 - actualLevel)].map(() => {
                iterator++;
                return (React.createElement("span", { key: `${guid}-${iterator}`, className: styles['sign-empty'], "aria-hidden": 'true' }, sign));
            }))));
};
export default PriceScale;
