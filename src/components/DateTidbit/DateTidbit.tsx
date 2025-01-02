import React, { forwardRef } from 'react';
import { HeadingType, SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import * as DataTypes from '../../types/data-types';
import { getVariantType } from '../../utils/utils';
import { WrapLink } from '../Link';
import DateComponent from '../Date/DateComponent';
import { Text } from '../Text';
import LineClamp from '../LineClamp';
import ErrorBoundary from '../ErrorBoundary';
import styles from './DateTidbit.module.css';

export type DateTidbitProps = {
	/**
	 * The object representing the data to display. Could be from a slide or a feed.
	 */
	data: DataTypes.DataType;
	/**
	 * Determines the heading tag associated with the title.
	 */
	heading?: HeadingType;
	/**
	 * An object with category IDs grouped into macro-categories.
	 */
	listingsCategoryMap: DataTypes.CategoryMap;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The `DateTidbit` component displays information about a date or event.
 */
const DateTidbit = forwardRef<HTMLDivElement, DateTidbitProps>(
	function DateTidbit(
		{
			data,
			listingsCategoryMap,
			heading = 3,
			className = '',
			...args
		},
		ref,
	) {
		const dataType = getVariantType({
			type: data.type,
			listingsCategoryMap,
			primaryCategory: data.primary_cat,
		});
		const classes = getClasses({
			classes: ['date-tidbit', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const hasDescription =
			data.description ?? data.teaser ?? undefined;
		const displayDate =
			data.date ??
			data.nextDate ??
			data.startDate ??
			data.endDate;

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
						{!!data.title && (
							<WrapLink
								link={data.link}
								className={styles['title-text']}
							>
								<Text
									as={`h${heading}`}
									variant='textLg'
									weight='semibold'
									className={styles.title}
								>
									{data.title}
								</Text>
							</WrapLink>
						)}
						{dataType === 'event' ? (
							<>
								{!!data.venue && (
									<Text
										variant='textSm'
										weight='medium'
									>
										<WrapLink
											className={`${styles.venue} ${styles['meta-text']}`}
											link={
												data.venue.url
													? {
															url: data
																.venue
																.url,
															target: '_blank',
													  }
													: undefined
											}
										>
											{data.venue.title}
										</WrapLink>
									</Text>
								)}
								{!!data.cat?.title && (
									<Text
										className={`${styles.cat} ${styles['meta-text']}`}
										variant='textSm'
										weight='medium'
									>
										{data.cat.title}
									</Text>
								)}
							</>
						) : (
							hasDescription !== undefined &&
							!!hasDescription?.trim().length && (
								<LineClamp maxLine={2}>
									<Text
										as='p'
										variant='bodySm'
										weight='regular'
										className={styles.description}
									>
										{hasDescription}
									</Text>
								</LineClamp>
							)
						)}
					</div>
				</article>
			</ErrorBoundary>
		);
	},
);

export default DateTidbit;
