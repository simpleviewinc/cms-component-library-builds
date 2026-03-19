import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate, {
	CoverLayoutTemplateProps,
} from './CoverLayoutTemplate';
import { Text } from '../../Text';
import { WrapLink } from '../../Link';
import styles from '../Cover.module.css';
import type { SVSharedCollectionTypeBase } from '../../../types/shared';
import DateComponent from '../../Date';

export interface EventCoverProps
	extends CoverLayoutTemplateProps,
		Pick<
			SVSharedCollectionTypeBase,
			'category' | 'venue' | 'nextDate'
		> {}

const EventCover = ({
	heading = 2,
	className = '',
	favoritesKey = 'event',
	venue,
	nextDate,
	category,
	ref,
	...otherProps
}: EventCoverProps) => {
	const classes = getClasses({
		classes: ['cover-event', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<CoverLayoutTemplate
			ref={ref}
			heading={heading}
			sticker={
				nextDate && (
					<DateComponent
						className={styles['date-box']}
						variant='sticker'
						sizeVariant='sm'
						date={nextDate}
					/>
				)
			}
			favoritesKey={favoritesKey}
			{...otherProps}
			className={classes}
		>
			{venue && (
				<WrapLink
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

			{category && (
				<Text
					className={styles.cat}
					as='p'
					variant='textXs'
					weight='medium'
				>
					{category.title}
				</Text>
			)}
		</CoverLayoutTemplate>
	);
};
export default EventCover;
