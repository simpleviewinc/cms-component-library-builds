import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout, {
	LEOSlideLayoutProps,
} from '../layout/LEOSlideLayout';
import { Text } from '../../Text';
import Rating from '../../Rating';
import LEOSlideMapButton, {
	LEOMapButtonProps,
} from './LEOSlideMapButton';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
import styles from '../LEOSlide.module.css';

type AttractionSlideProps = LEOSlideLayoutProps &
	Partial<Pick<LEOMapButtonProps, 'onViewOnMapClick'>> &
	Pick<
		SVSharedCollectionTypeBase,
		'category' | 'region' | 'tripAdvisor'
	>;

const AttractionSlide = ({
	id,
	category,
	region,
	tripAdvisor,
	onViewOnMapClick,
	className = '',
	...otherProps
}: AttractionSlideProps) => {
	const classes = getClasses({
		classes: [
			'leo-slide-attraction',
			'attraction',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<LEOSlideLayout
			id={id}
			favoritesKey='attraction'
			{...otherProps}
			className={classes}
		>
			{region && (
				<Text
					className={styles['meta-text']}
					as='p'
					variant='textSm'
					weight='medium'
				>
					{region.title}
				</Text>
			)}
			{category && (
				<Text
					className={styles['meta-text']}
					as='p'
					variant='textSm'
					weight='medium'
				>
					{category.title}
				</Text>
			)}
			{!!tripAdvisor?.rating && (
				<Rating
					className={styles.rating}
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
		</LEOSlideLayout>
	);
};

export default AttractionSlide;
