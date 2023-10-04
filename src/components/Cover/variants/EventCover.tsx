import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { DataType } from '../../../types/data-types';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import SlideMedia from '../../SlideMedia';
// eslint-disable-next-line import/no-named-default
import { default as SVDate } from '../../Date';
import DateRange from '../../DateRange';
import styles from '../Cover.module.css';

export type EventCardProps = {
	data: DataType;
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const EventCard = forwardRef<HTMLElement, EventCardProps>(
	function EventCard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['cover-event', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const hasDetailList =
			!!data.venue || !!data.startDate || !!data.endDate;

		return (
			<article
				className={classes}
				ref={ref}
				aria-labelledby={`${data._id}_title`}
				{...otherProps}
			>
				{!!data.isDTN && (
					<Text
						as='span'
						variant='slideSponsored'
						className={styles.sponsored}
					>
						Sponsored
					</Text>
				)}

				<div className={styles['cover-inner']}>
					<SlideMedia
						asset={{
							defaultSource: {
								imageUrl: data.asset.thumbnail,
							},
							altText: data.asset.altText,
						}}
						type={data.asset.type}
						hasTripBuilder={data.hasTripBuilder}
						link={data.link}
					/>

					<div className={styles.details}>
						{!!data.nextDate && (
							<SVDate
								className={styles['date-box']}
								variant='sticker'
								date={new Date(data.nextDate)}
							/>
						)}

						<Text
							className={styles['cover-title']}
							id={`${data._id}_title`}
							as={`h${heading}`}
							variant='slideTitle'
						>
							{data.title}
						</Text>

						{hasDetailList && (
							<>
								{!!data.venue && (
									<Text variant='slideMeta'>
										{data.venue.title}
									</Text>
								)}

								{(!!data.startDate ||
									!!data.endDate) && (
									<Text variant='slideMeta'>
										<DateRange
											startDate={
												data.startDate
													? new Date(
															data.startDate,
													  )
													: undefined
											}
											endDate={
												data.endDate
													? new Date(
															data.endDate,
													  )
													: undefined
											}
										/>
									</Text>
								)}
							</>
						)}
					</div>
				</div>
			</article>
		);
	},
);

export default EventCard;
