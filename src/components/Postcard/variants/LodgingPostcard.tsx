import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import Rating from '../../Rating';
import PostcardLayout, {
	PostcardLayoutProps,
} from '../layout/PostcardLayout';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
import styles from './LodgingPostcard.module.css';

export interface LodgingPostcardProps
	extends PostcardLayoutProps,
		Pick<
			SVSharedCollectionTypeBase,
			'region' | 'rating' | 'category'
		> {}

const LodgingPostcard = ({
	heading,
	className = '',
	favoritesKey = 'listing',
	region,
	rating,
	category,
	ref,
	...otherProps
}: LodgingPostcardProps) => {
	const classes = getClasses({
		classes: [
			'lodging',
			'postcard-lodging',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<PostcardLayout
			ref={ref}
			className={classes}
			heading={heading}
			favoritesKey={favoritesKey}
			{...otherProps}
		>
			<div className={styles['text-content']}>
				{region && (
					<Text
						variant='textSm'
						className={styles.region}
					>
						{region.title}
					</Text>
				)}
				{category && (
					<Text
						variant='textSm'
						className={styles.subcat}
					>
						{category.title}
					</Text>
				)}
				{rating && (
					<Rating
						className={styles.rating}
						rating={rating.rating}
						tripAdvisorRatingImageUrl={rating.image}
						ratingLink={rating.link}
					/>
				)}
			</div>
		</PostcardLayout>
	);
};

export default LodgingPostcard;
