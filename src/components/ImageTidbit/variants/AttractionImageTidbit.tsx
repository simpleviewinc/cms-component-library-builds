import React from 'react';
import ImageTidbitLayoutTemplate, {
	ImageTidbitLayoutTemplateProps,
} from './ImageTidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import Rating from '../../Rating';
import { Text } from '../../Text';
import styles from '../ImageTidbit.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

export interface AttractionImageTidbitProps
	extends ImageTidbitLayoutTemplateProps,
		Pick<SVSharedCollectionTypeBase, 'region' | 'rating'> {}

const AttractionImageTidbit = ({
	heading = 2,
	className = '',
	favoritesKey = 'listing',
	region,
	rating,
	ref,
	...otherProps
}: AttractionImageTidbitProps) => {
	const classes = getClasses({
		classes: ['attraction', ...className.trim().split(' ')],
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
			{region && (
				<Text
					className={`${styles['meta-text']} ${styles.region}`}
					variant='textSm'
					weight='medium'
				>
					{region.title}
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

export default AttractionImageTidbit;
