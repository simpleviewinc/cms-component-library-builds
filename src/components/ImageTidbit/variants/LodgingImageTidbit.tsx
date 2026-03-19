import React from 'react';
import ImageTidbitLayoutTemplate, {
	ImageTidbitLayoutTemplateProps,
} from './ImageTidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import Rating from '../../Rating';
import { Text } from '../../Text';
import styles from '../ImageTidbit.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

export interface LodgingImageTidbitProps
	extends ImageTidbitLayoutTemplateProps,
		Pick<SVSharedCollectionTypeBase, 'rating' | 'category'> {}

const LodgingImageTidbit = ({
	heading = 2,
	className = '',
	favoritesKey = 'listing',
	rating,
	category,
	ref,
	...otherProps
}: LodgingImageTidbitProps) => {
	const classes = getClasses({
		classes: ['lodging', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<ImageTidbitLayoutTemplate
			className={classes}
			heading={heading}
			ref={ref}
			favoritesKey={favoritesKey}
			{...otherProps}
		>
			{category && (
				<Text
					className={`${styles['meta-text']} ${styles.category}`}
					variant='textSm'
					weight='medium'
				>
					{category.title}
				</Text>
			)}
			{rating && (
				<Rating
					className={styles.rating}
					rating={rating.rating}
					ratingLink={rating.link}
					tripAdvisorRatingImageUrl={rating.image}
				/>
			)}
		</ImageTidbitLayoutTemplate>
	);
};

export default LodgingImageTidbit;
