import React from 'react';
import { getClasses } from '../../lib/componentLib';
import DateRange from '../DateRange';
import ErrorBoundary from '../ErrorBoundary';
import styles from './OfferDateValid.module.css';
/**
 * The `OfferDateValid` component renders a prefix string with a date range or single date.
 */
const OfferDateValid = ({ startDate, endDate, validRangePrefix = 'Valid', validStartDatePrefix = 'Valid Starting', validEndDatePrefix = 'Valid Through', format = 'MMM d, yyyy', className = '', ref, ...remainingProps }) => {
    if (!startDate && !endDate)
        return null;
    const classes = getClasses({
        classes: ['offer-date-valid', ...className.trim().split(' ')],
        cssModules: [styles],
    });
    let validPrefix = '';
    if (startDate && endDate) {
        validPrefix = validRangePrefix;
    }
    else if (startDate && !endDate) {
        validPrefix = validStartDatePrefix;
    }
    else if (!startDate && endDate) {
        validPrefix = validEndDatePrefix;
    }
    return (React.createElement(ErrorBoundary, { name: 'Offer Date Valid' },
        React.createElement("span", { className: classes, ref: ref, ...remainingProps },
            !!startDate && !!endDate && (React.createElement("span", { className: styles['valid-prefix'] },
                validPrefix,
                ":")),
            React.createElement(DateRange, { startDatePrefix: `${validPrefix}:`, endDatePrefix: `${validPrefix}:`, startDate: startDate, endDate: endDate, format: format }))));
};
export default OfferDateValid;
