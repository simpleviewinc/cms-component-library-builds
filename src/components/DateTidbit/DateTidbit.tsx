import React, { forwardRef } from 'react';

import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';

import styles from './DateTidbit.module.css';

export type DateTidbitProps = {
	/**
	 * The date to be displayed, should be an ISO 8601 formatted date string
	 */
	date?: string;
	/**
	 * The start date to be displayed, should be an ISO 8601 formatted date string
	 */
	startDate?: string;
	/**
	 * The end date to be displayed, should be an ISO 8601 formatted date string
	 */
	endDate?: string;
	/**
	 * The title text to be displayed
	 */
	title?: string;
	/**
	 * The description text to be displayed
	 */
	description?: string;
	/**
	 * The size of the tidbit (defaults to `sm` on mobile and `md` on tablet/desktop, always `sm` on mobile viewport widths)
	 */
	sizeVariant?: 'sm' | 'md';
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The `DateTidbit` component displays information about a date or event.
 */
const DateTidbit = forwardRef<HTMLDivElement, DateTidbitProps>(
	function DateTidbit(
		{
			date,
			startDate,
			endDate,
			title,
			description,
			sizeVariant = 'md',
			className = '',
			...args
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['date-tidbit', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='DateTidbit'>
				<div
					ref={ref}
					className={classes}
					{...args}
				/>
			</ErrorBoundary>
		);
	},
);

export default DateTidbit;
