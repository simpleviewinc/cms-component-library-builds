import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout, {
	LEOSlideLayoutProps,
} from '../layout/LEOSlideLayout';
import LEOSlideMapButton, {
	LEOMapButtonProps,
} from './LEOSlideMapButton';
import { Text } from '../../Text';
import Rating from '../../Rating';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
import LEOSlideBookingContent from '../LEOSlideBookingContent/LEOSlideBookingContent';
import slideStyles from '../LEOSlide.module.css';
import styles from './LodgingSlide.module.css';
import LEOSlideBulletItems from '../LEOSlideBulletItems/LEOSlideBulletItems';

type LodgingSlideProps = LEOSlideLayoutProps &
	Partial<Pick<LEOMapButtonProps, 'onViewOnMapClick'>> &
	Pick<
		SVSharedCollectionTypeBase,
		| 'booking'
		| 'region'
		| 'category'
		| 'tripAdvisor'
		| 'bulletItems'
		| 'rateLabel'
	>;

const LodgingSlide = ({
	id,
	booking,
	region,
	category,
	tripAdvisor,
	bulletItems,
	onViewOnMapClick,
	rateLabel = 'Starting At',
	className = '',
	...otherProps
}: LodgingSlideProps) => {
	const classes = getClasses({
		classes: [
			'leo-slide-lodging',
			'lodging',
			booking ? 'booking' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<LEOSlideLayout
			id={id}
			className={classes}
			contentRight={
				booking && (
					<LEOSlideBookingContent
						booking={booking}
						rateLabel={rateLabel}
					/>
				)
			}
			favoritesKey='lodging'
			{...otherProps}
		>
			{region && (
				<Text
					className={slideStyles['meta-text']}
					as='p'
					variant='textSm'
					weight='medium'
				>
					{region.title}
				</Text>
			)}
			{category && (
				<Text
					className={slideStyles['meta-text']}
					as='p'
					variant='textSm'
					weight='medium'
				>
					{category.title}
				</Text>
			)}
			{!!tripAdvisor?.rating && (
				<Rating
					className={slideStyles.rating}
					rating={tripAdvisor.rating}
					ratingLink={tripAdvisor.reviewLink}
					tripAdvisorRatingImageUrl={tripAdvisor.ratingImage}
				/>
			)}
			{id && onViewOnMapClick && (
				<LEOSlideMapButton
					id={id}
					onViewOnMapClick={onViewOnMapClick}
				/>
			)}
			{bulletItems && (
				<LEOSlideBulletItems
					bulletItems={bulletItems}
					className={styles.amenities}
				/>
			)}
		</LEOSlideLayout>
	);
};

export default LodgingSlide;
