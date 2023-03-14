import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import SlideMedia, { AssetType } from '../../SlideMedia';
import { WrapLink, LinkAsset } from '../../Link';
import Date from '../../Date';
import { List, ListItem } from '../../List';
import DateRange from '../../DateRange';
import styles from '../Card.module.css';

export type EventCardProps = {
	data: {
		asset: AssetType;
		title: string;
		link?: LinkAsset;
		location?: string;
		startDate?: Date;
		endDate?: Date;
		nextDate?: Date;
		hasTripBuilder?: boolean;
		sponsored?: boolean;
	};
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
		const hasDetailList = [
			!!data.location?.trim().length,
			!!data.startDate || !!data.endDate,
		].some((item) => item);

		return (
			<article
				className={classes}
				ref={ref}
				{...otherProps}
			>
				{!!data.sponsored && (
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
							<Date
								className={styles['date-box']}
								variant='mini'
								date={data.nextDate}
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
								{!!data.location?.trim().length && (
									<ListItem
										className={styles['minor-text']}
									>
										{data.location}
									</ListItem>
								)}

								{(!!data.startDate ||
									!!data.endDate) && (
									<ListItem
										className={styles['minor-text']}
									>
										<DateRange
											startDate={data.startDate}
											endDate={data.endDate}
										/>
									</ListItem>
								)}
							</List>
						)}
					</div>

					<SlideMedia
						asset={data.asset}
						link={data.link}
						hasTripBuilder={data.hasTripBuilder}
					/>
				</div>
			</article>
		);
	},
);

export default EventCard;
