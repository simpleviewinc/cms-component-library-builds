import React, { forwardRef } from 'react';

import ErrorBoundary from '../ErrorBoundary';
import { HeadingType, SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { LinkAsset, WrapLink } from '../Link';
import DateComponent, { DateProps } from '../Date/DateComponent';
import { Text } from '../Text';
import LineClamp from '../LineClamp';
import DateRange from '../DateRange';

import styles from './DateTidbit.module.css';

export type DateTidbitProps = {
	/**
	 * Determines the heading tag associated with the title.
	 */
	heading?: HeadingType;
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
	/**
	 * The link to wrap the tidbit with
	 */
	link?: LinkAsset;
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
			link,
			sizeVariant = 'md',
			heading = 3,
			className = '',
			...args
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'date-tidbit',
				sizeVariant,
				!!startDate && !!endDate ? 'with-range' : '',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		const displayDate = date ?? startDate ?? endDate;

		const dateStickerSizeVariantMap = {
			sm: 'md',
			md: 'lg',
		};

		return (
			<ErrorBoundary name='DateTidbit'>
				<article
					ref={ref}
					className={classes}
					{...args}
				>
					<WrapLink
						className={styles['content-wrapper']}
						link={link}
					>
						{!!displayDate && (
							<DateComponent
								date={displayDate}
								variant='sticker'
								sizeVariant={
									dateStickerSizeVariantMap[
										sizeVariant
									] as DateProps['sizeVariant']
								}
							/>
						)}
						<div className={styles['text-wrapper']}>
							{!!title && (
								<Text
									as={`h${heading}`}
									variant={
										sizeVariant === 'sm'
											? 'textLg'
											: 'textXl'
									}
									weight='semibold'
									className={styles.title}
								>
									{title}
								</Text>
							)}
							{!!description && (
								<LineClamp maxLine={2}>
									<Text
										as='p'
										variant='textSm'
										weight='regular'
										className={styles.description}
									>
										{description}
									</Text>
								</LineClamp>
							)}
							{(!!startDate || !!endDate) && (
								<DateRange
									startDate={startDate}
									endDate={endDate}
								/>
							)}
						</div>
					</WrapLink>
				</article>
			</ErrorBoundary>
		);
	},
);

export default DateTidbit;
