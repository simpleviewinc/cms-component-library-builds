import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { DataType } from '../../../types/data-types';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import SlideMedia from '../../SlideMedia';
import { WrapLink } from '../../Link';
// eslint-disable-next-line import/no-named-default
import { default as SVDate } from '../../Date';
import { List, ListItem } from '../../List';
import DateRange from '../../DateRange';
import styles from '../Card.module.css';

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
			classes: ['card', 'slide', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const hasDetailList =
			!!data.venue || !!data.startDate || !!data.endDate;

		return (
			<article
				className={classes}
				ref={ref}
				{...otherProps}
			>
				{!!data.isDTN && (
					<Text
						as='span'
						className={`${styles['minor-text']} ${styles.sponsored}`}
					>
						Sponsored
					</Text>
				)}

				<div className={styles['card-inner']}>
					<div className={styles.details}>
						{!!data.nextDate && (
							<SVDate
								className={styles['date-box']}
								variant='mini'
								date={new Date(data.nextDate)}
							/>
						)}

						<Text
							className={styles['card-title']}
							as={`h${heading}`}
							variant={`heading${heading}`}
						>
							<WrapLink link={data.link}>
								{data.title}
							</WrapLink>
						</Text>

						{hasDetailList && (
							<List className={styles['card-list']}>
								{!!data.venue && (
									<ListItem
										className={styles['minor-text']}
									>
										{data.venue.title}
									</ListItem>
								)}

								{(!!data.startDate ||
									!!data.endDate) && (
									<ListItem
										className={styles['minor-text']}
									>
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
									</ListItem>
								)}
							</List>
						)}
					</div>

					<SlideMedia
						asset={{
							defaultSource: {
								imageUrl: data.asset.thumbnail,
							},
						}}
						type={data.asset.type}
						link={data.link}
						hasTripBuilder={data.hasTripBuilder}
					/>
				</div>
			</article>
		);
	},
);

export default EventCard;
