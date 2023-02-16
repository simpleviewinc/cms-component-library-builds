import React, { forwardRef } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponent } from '../../types/shared';
import DateRange from '../DateRange';
import Date from '../Date';
import styles from './OfferDateValid.module.css';

export type OfferDateValidProps = {
	/**
	 * Sets a start date for the offer.
	 * This property gets passed into the `DateRange` component if an `endDate` is also present. Otherwise, it gets passed into the `Date` component.
	 */
	startDate?: Date;
	/**
	 * Sets an end date for the offer.
	 * This property gets passed into the `DateRange` component if a `startDate` is also present. Otherwise, it gets passed into the `Date` component.
	 */
	endDate?: Date;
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
		const classes = getClasses({
			classes: [
				'offer-date-valid',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});
		let validPrefix: string;

		if (!!startDate && !!endDate) {
			validPrefix = validRangePrefix;
		} else if (!!startDate && !endDate) {
			validPrefix = validStartDatePrefix;
		} else if (!startDate && !!endDate) {
			validPrefix = validEndDatePrefix;
		} else {
			// return null if there is no valid start or end date
			return null;
		}

		return (
			<span
				className={classes}
				ref={ref}
				{...remainingProps}
			>
				<span className={styles['valid-prefix']}>
					{validPrefix}:
				</span>
				{!!startDate && !!endDate && (
					<DateRange
						startDate={startDate}
						endDate={endDate}
						format={format}
					/>
				)}
				{!!startDate && !endDate && (
					<Date
						date={startDate}
						format={format}
					/>
				)}
				{!startDate && !!endDate && (
					<Date
						date={endDate}
						format={format}
					/>
				)}
			</span>
		);
	},
);

export default OfferDateValid;
