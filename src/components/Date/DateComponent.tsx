import React, { forwardRef } from 'react';
import { format as formatDate, formatISO } from 'date-fns';
import { getClasses } from '../../lib/componentLib';
import styles from './Date.module.css';
import { SVComponent } from '../../types/shared';
import ErrorBoundary from '../ErrorBoundary';

export enum DateStyleVariants {
	sticker = 'date-sticker',
	stickerVertical = 'date-sticker-vertical',
	stickerHorizontal = 'date-sticker-horizontal',
	inherit = 'date-inherit',
}

export type DateProps = {
	/**
	 * Sets the date. Should be an ISO 8601 formatted date string.
	 */
	date: string;
	/**
	 * Sets the format of the date. This is ignored when any sticker variant is selected. Date formats use Unicode tokens: (https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table)
	 */
	format?: string;
	/**
	 * Sets the visual styling of the date.
	 */
	variant?:
		| 'sticker'
		| 'stickerVertical'
		| 'stickerHorizontal'
		| 'inherit';
	/**
	 * Sets the size of the date when using the variant: `sticker`, `stickerVertical`, or `stickerHorizontal`. `stickerHorizontal` does not support size 'lg' and `stickerVertical` does not support size 'md'.
	 */
	sizeVariant?: 'xs' | 'sm' | 'md' | 'lg';
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLTimeElement>;

/**
 * The `DateComponent` allows dates to be visualized in a number of styles and formats. The parent container should have `overflow: clip` css set to ensure that the `border-radius` is inherited.
 */

const DateComponent = forwardRef<HTMLTimeElement, DateProps>(
	function DateComponent(
		{
			date: dateString,
			format = 'MMM d, yyyy',
			variant = 'inherit',
			sizeVariant = 'sm',
			className = '',
			...extraProps
		},
		ref,
	) {
		const variantClass = DateStyleVariants[variant];
		let size = sizeVariant;

		let isValidFormat = true;
		try {
			formatDate(new Date(), format);
		} catch (err) {
			isValidFormat = false;
		}

		let isValidDate = true;
		try {
			formatISO(new Date(dateString));
		} catch (err) {
			isValidDate = false;
		}

		if (process.env.NODE_ENV !== 'production') {
			if (
				variant === 'stickerVertical' &&
				(sizeVariant === 'md' || sizeVariant === 'xs')
			) {
				/* eslint-disable-next-line no-console */
				console.warn(
					`Date component: This variant does not support the sizeVariant ${sizeVariant}. The sizeVariant will be set to 'sm' instead.`,
				);
				size = 'sm';
			}
			if (
				variant === 'stickerHorizontal' &&
				sizeVariant === 'lg'
			) {
				/* eslint-disable-next-line no-console */
				console.warn(
					`Date component: This variant does not support the sizeVariant 'lg'. The sizeVariant will be set to 'md' instead.`,
				);
				size = 'md';
			}
			if (
				variant === 'stickerHorizontal' &&
				sizeVariant === 'xs'
			) {
				/* eslint-disable-next-line no-console */
				console.warn(
					`Date component: This variant does not support the sizeVariant 'xs'. The sizeVariant will be set to 'sm' instead.`,
				);
				size = 'sm';
			}
			if (!isValidFormat && !!format) {
				/* eslint-disable-next-line no-console */
				console.error(
					`Date component: The date format "${format}" is not valid.`,
				);
			}
			if (!isValidDate) {
				/* eslint-disable-next-line no-console */
				console.error(
					`Date component: The date "${dateString}" is not a valid ISO 8601 date.`,
				);
			}
		}

		if (!isValidDate) {
			return null;
		}

		const date = new Date(dateString);

		const isMini =
			variant === 'sticker' ||
			variant === 'stickerVertical' ||
			variant === 'stickerHorizontal';

		const classes = getClasses({
			classes: [
				'date',
				variantClass,
				size,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		const dateTimeFormat = formatISO(date, {
			representation: 'date',
		});

		return (
			<ErrorBoundary
				name='Date'
				propagate={isMini ? 'self' : 'parent'}
				fallback={isMini ? <span /> : null}
			>
				<span className='sr-only'>
					{isMini
						? `Date: ${formatDate(date, 'MMMM d, yyyy')}`
						: formatDate(date, 'MMMM d, yyyy')}{' '}
				</span>
				<time
					ref={ref}
					className={classes}
					dateTime={dateTimeFormat}
					aria-hidden
					{...extraProps}
				>
					{isMini ? (
						<>
							<span className={styles['date-month']}>
								{formatDate(date, 'MMM')}
							</span>
							{variant === 'stickerHorizontal' ? (
								<span
									className={styles.space}
									style={{ whiteSpace: 'pre' }}
									aria-hidden
								>
									{' '}
								</span>
							) : (
								''
							)}
							<span className={styles['date-day']}>
								{formatDate(date, 'd')}
							</span>
						</>
					) : (
						formatDate(
							date,
							isValidFormat ? format : 'MMM d, yyyy',
						)
					)}
				</time>
			</ErrorBoundary>
		);
	},
);

export default DateComponent;
