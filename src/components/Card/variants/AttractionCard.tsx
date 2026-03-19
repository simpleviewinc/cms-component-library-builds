import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import CardLayoutTemplate, {
	CardLayoutTemplateProps,
} from './CardLayoutTemplate';
import Rating from '../../Rating';
import Sticker from '../../Sticker';
import styles from '../Card.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

export interface AttractionCardProps
	extends CardLayoutTemplateProps,
		Pick<
			SVSharedCollectionTypeBase,
			'region' | 'category' | 'rating'
		> {}

const AttractionCard = ({
	region,
	category,
	rating,
	favoritesKey = 'listing',
	heading = 2,
	className = '',
	ref,
	...otherProps
}: AttractionCardProps) => {
	const classes = getClasses({
		classes: ['card-attraction', ...className.trim().split(' ')],
		cssModules: [styles],
	});
	const hasDetailList = !!region || !!category || !!rating;

	return (
		<CardLayoutTemplate
			ref={ref}
			heading={heading}
			sticker={
				category && (
					<Sticker
						className={styles['card-tag']}
						colorVariant='brand'
						size='medium'
						title={category.title}
					/>
				)
			}
			favoritesKey={favoritesKey}
			{...otherProps}
			className={classes}
		>
			{hasDetailList && (
				<>
					{!!region && (
						<Text
							className={styles.region}
							variant='textXs'
							weight='medium'
						>
							{region.title}
						</Text>
					)}
					{!!rating && (
						<Rating
							className={styles.rating}
							rating={rating.rating}
							ratingLink={rating.link}
							tripAdvisorRatingImageUrl={rating.image}
						/>
					)}
				</>
			)}
		</CardLayoutTemplate>
	);
};
export default AttractionCard;
