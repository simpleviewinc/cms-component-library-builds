import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout, {
	LEOSlideLayoutProps,
} from '../layout/LEOSlideLayout';
import DateComponent from '../../Date';
import { WrapLink } from '../../Link';
import { Text } from '../../Text';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
import LEOSlideTicketsFooter from '../LEOSlideTicketsFooter/LEOSlideTicketsFooter';
import styles from '../LEOSlide.module.css';

type EventSlideProps = LEOSlideLayoutProps &
	Pick<
		SVSharedCollectionTypeBase,
		'nextDate' | 'venue' | 'category' | 'tickets'
	>;

const EventSlide = ({
	nextDate,
	venue,
	category,
	tickets,
	className = '',
	...otherProps
}: EventSlideProps) => {
	const classes = getClasses({
		classes: [
			'leo-slide-event',
			'event',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	const contentLeft = nextDate && (
		<DateComponent
			className={styles['date-sticker-left']}
			variant='stickerVertical'
			sizeVariant='lg'
			date={nextDate}
		/>
	);
	const stickerContent = nextDate && (
		<DateComponent
			className={styles['date-sticker']}
			variant='sticker'
			date={nextDate}
		/>
	);

	const venueText = venue && (
		<Text
			variant='textSm'
			weight='medium'
		>
			{venue.title}
		</Text>
	);

	return (
		<LEOSlideLayout
			className={classes}
			favoritesKey='event'
			contentLeft={contentLeft}
			stickerContent={stickerContent}
			{...otherProps}
		>
			{venueText &&
				(venue.url ? (
					<WrapLink
						className={styles.location}
						link={{
							url: venue.url,
						}}
					>
						{venueText}
					</WrapLink>
				) : (
					venueText
				))}
			{category && (
				<Text
					className={styles.category}
					variant='textSm'
					weight='medium'
				>
					{category.title}
				</Text>
			)}
			{tickets && <LEOSlideTicketsFooter {...tickets} />}
		</LEOSlideLayout>
	);
};

export default EventSlide;
