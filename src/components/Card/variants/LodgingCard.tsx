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

export interface LodgingCardProps
	extends CardLayoutTemplateProps,
		Pick<
			SVSharedCollectionTypeBase,
			'region' | 'category' | 'rating'
		> {}

const LodgingCard = ({
	category,
	rating,
	region,
	credit,
	favoritesKey = 'listing',
	className = '',
	ref,
	...otherProps
}: LodgingCardProps) => {
	const classes = getClasses({
		classes: ['card-lodging', ...className.trim().split(' ')],
		cssModules: [styles],
	});
	const hasDetailList = !!category || !!rating;

	return (
		<CardLayoutTemplate
			ref={ref}
			sticker={
				region && (
					<Sticker
						className={styles['card-tag']}
						colorVariant='brand'
						size='medium'
						title={region.title}
					/>
				)
			}
			credit={credit}
			favoritesKey={favoritesKey}
			{...otherProps}
			className={classes}
		>
			{hasDetailList && (
				<>
					{category && (
						<Text
							className={styles.subcat}
							variant='textXs'
							weight='medium'
						>
							{category.title}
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
export default LodgingCard;
