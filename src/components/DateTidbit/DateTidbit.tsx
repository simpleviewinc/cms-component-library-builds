import React, { forwardRef } from 'react';
import { CategoryType } from '../../types/data-types';
import ErrorBoundary from '../ErrorBoundary';
import { HeadingType, SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { LinkAsset, WrapLink } from '../Link';
import DateComponent from '../Date/DateComponent';
import { Text } from '../Text';
import LineClamp from '../LineClamp';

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
	 * The link to wrap the tidbit with
	 */
	link?: LinkAsset;
	/**
	 * The venue of the event, if applicable
	 */
	venue?: CategoryType;
	/**
	 * The event category, if applicable
	 */
	cat?: CategoryType;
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
			venue,
			cat: category,
			heading = 3,
			className = '',
			...args
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['date-tidbit', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const displayDate = date ?? startDate ?? endDate;
		const hasDescription = !venue && !category;

		return (
			<ErrorBoundary name='DateTidbit'>
				<article
					ref={ref}
					className={classes}
					{...args}
				>
					{!!displayDate && (
						<DateComponent
							date={displayDate}
							variant='sticker'
							sizeVariant='md'
						/>
					)}
					<div className={styles['text-wrapper']}>
						{!!title && (
							<Text
								as={`h${heading}`}
								variant='textLg'
								weight='semibold'
								className={styles.title}
							>
								<WrapLink
									link={link}
									className={styles['title-text']}
								>
									{title}
								</WrapLink>
							</Text>
						)}
						{hasDescription &&
							!!description?.trim().length && (
								<LineClamp maxLine={2}>
									<Text
										as='p'
										variant='bodySm'
										weight='regular'
										className={styles.description}
									>
										{description}
									</Text>
								</LineClamp>
							)}
						{!!venue && (
							<Text
								variant='textSm'
								weight='medium'
							>
								<WrapLink
									className={`${styles.venue} ${styles['meta-text']}`}
									link={
										venue.url
											? {
													url: venue.url,
													target: '_blank',
											  }
											: undefined
									}
								>
									{venue.title}
								</WrapLink>
							</Text>
						)}
						{!!category?.title && (
							<Text
								className={`${styles.category} ${styles['meta-text']}`}
								variant='textSm'
								weight='medium'
							>
								{category.title}
							</Text>
						)}
					</div>
				</article>
			</ErrorBoundary>
		);
	},
);

export default DateTidbit;
