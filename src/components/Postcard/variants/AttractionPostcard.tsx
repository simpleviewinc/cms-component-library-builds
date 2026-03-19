import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import PostcardLayout, {
	PostcardLayoutProps,
} from '../layout/PostcardLayout';
import Rating from '../../Rating';
import { Text } from '../../Text';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
import styles from './AttractionPostcard.module.css';

export interface AttractionPostcardProps
	extends PostcardLayoutProps,
		Pick<
			SVSharedCollectionTypeBase,
			'region' | 'rating' | 'category'
		> {}

const AttractionPostcard = ({
	heading = 2,
	className = '',
	favoritesKey = 'listing',
	region,
	rating,
	category,
	ref,
	...otherProps
}: AttractionPostcardProps) => {
	const classes = getClasses({
		classes: [
			'attraction',
			'postcard-attraction',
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

export default AttractionPostcard;
