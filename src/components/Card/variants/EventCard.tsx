import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import CardLayoutTemplate, {
	CardLayoutTemplateProps,
} from './CardLayoutTemplate';
import { WrapLink } from '../../Link';
import DateComponent from '../../Date';
import styles from '../Card.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

export interface EventCardProps
	extends CardLayoutTemplateProps,
		Pick<
			SVSharedCollectionTypeBase,
			'nextDate' | 'category' | 'venue'
		> {}

const EventCard = ({
	nextDate,
	category,
	venue,
	favoritesKey = 'event',
	heading = 2,
	className = '',
	ref,
	...otherProps
}: EventCardProps) => {
	const classes = getClasses({
		classes: ['card-event', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<CardLayoutTemplate
			ref={ref}
			heading={heading}
			sticker={
				nextDate && (
					<DateComponent
						className={styles['date-box']}
						variant='sticker'
						date={nextDate}
					/>
				)
			}
			favoritesKey={favoritesKey}
			{...otherProps}
			className={classes}
		>
			{!!venue && (
				<WrapLink
					className={styles['venue-wrapper']}
					link={venue.url ? { url: venue.url } : undefined}
				>
					<Text
						className={styles.venue}
						variant='textXs'
						weight='medium'
					>
						{venue.title}
					</Text>
				</WrapLink>
			)}

			{!!category && (
				<Text
					className={styles.cat}
					variant='textXs'
					weight='medium'
				>
					{category.title}
				</Text>
			)}
		</CardLayoutTemplate>
	);
};
export default EventCard;
