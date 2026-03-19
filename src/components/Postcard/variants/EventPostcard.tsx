import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import PostcardLayout, {
	PostcardLayoutProps,
} from '../layout/PostcardLayout';
import { Text } from '../../Text';
import DateComponent from '../../Date';
import { WrapLink } from '../../Link';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
import styles from './EventPostcard.module.css';

export interface EventPostcardProps
	extends PostcardLayoutProps,
		Pick<
			SVSharedCollectionTypeBase,
			'category' | 'venue' | 'nextDate'
		> {}

const EventPostcard = ({
	heading,
	className = '',
	favoritesKey = 'event',
	category,
	venue,
	nextDate,
	ref,
	...otherProps
}: EventPostcardProps) => {
	const classes = getClasses({
		classes: [
			'event',
			'postcard-event',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<PostcardLayout
			ref={ref}
			className={classes}
			heading={heading}
			contentLeft={
				nextDate && (
					<DateComponent
						className={styles['date-sticker']}
						variant='stickerVertical'
						sizeVariant='sm'
						date={nextDate}
					/>
				)
			}
			favoritesKey={favoritesKey}
			{...otherProps}
		>
			<div className={styles['text-content']}>
				{venue && (
					<WrapLink
						className={styles['venue-wrapper']}
						link={
							venue.url ? { url: venue.url } : undefined
						}
					>
						<Text
							variant='textSm'
							weight='medium'
							className={styles.venue}
						>
							{venue.title}
						</Text>
					</WrapLink>
				)}
				{category && (
					<Text
						variant='textSm'
						weight='medium'
						className={styles.subcat}
					>
						{category.title}
					</Text>
				)}
			</div>
		</PostcardLayout>
	);
};

export default EventPostcard;
