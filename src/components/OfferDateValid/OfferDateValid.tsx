import React, { forwardRef } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponent } from '../../types/shared';
import DateRange from '../DateRange';
import styles from './OfferDateValid.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type OfferDateValidProps = {
	/**
	 * Sets a start date for the offer. Should be an ISO 8601 formatted date string.
	 * This property gets passed into the `DateRange` component if an `endDate` is also present. Otherwise, it gets passed into the `Date` component.
	 */
	startDate?: string;
	/**
	 * Sets an end date for the offer. Should be an ISO 8601 formatted date string.
	 * This property gets passed into the `DateRange` component if a `startDate` is also present. Otherwise, it gets passed into the `Date` component.
	 */
	endDate?: string;
	/**
	 * Sets the prefix for a valid date range. Default is 'Valid'.
	 */
	validRangePrefix?: string;
	/**
	 * Sets the prefix for a valid start date. Default is 'Valid Starting'.
	 */
	validStartDatePrefix?: string;
	/**
	 * Sets the prefix for a valid end date. Default is 'Valid Through'.
	 */
	validEndDatePrefix?: string;
	/**
	 * Sets the date format. This property ultimately gets passed into the `Date` component.
	 */
	format?: string;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLSpanElement>;

/**
 * The `OfferDateValid` component renders a prefix string with a date range or single date.
 */
const OfferDateValid = forwardRef<HTMLSpanElement, OfferDateValidProps>(
	function OfferDateValid(
		{
			startDate,
			endDate,
			validRangePrefix = 'Valid',
			validStartDatePrefix = 'Valid Starting',
			validEndDatePrefix = 'Valid Through',
			format = 'MMM d, yyyy',
			className = '',
			...remainingProps
		},
		ref,
	) {
		if (!startDate && !endDate) return null;

		const classes = getClasses({
			classes: [
				'offer-date-valid',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});
		let validPrefix = '';

		if (startDate && endDate) {
			validPrefix = validRangePrefix;
		} else if (startDate && !endDate) {
			validPrefix = validStartDatePrefix;
		} else if (!startDate && endDate) {
			validPrefix = validEndDatePrefix;
		}

		return (
			<ErrorBoundary name='Offer Date Valid'>
				<span
					className={classes}
					ref={ref}
					{...remainingProps}
				>
					{!!startDate && !!endDate && (
						<span className={styles['valid-prefix']}>
							{validPrefix}:
						</span>
					)}

					<DateRange
						startDatePrefix={`${validPrefix}:`}
						endDatePrefix={`${validPrefix}:`}
						startDate={startDate}
						endDate={endDate}
						format={format}
					/>
				</span>
			</ErrorBoundary>
		);
	},
);

export default OfferDateValid;
