import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate, {
	CoverLayoutTemplateProps,
} from './CoverLayoutTemplate';
import { Text } from '../../Text';
import Rating from '../../Rating';
import styles from '../Cover.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
import Sticker from '../../Sticker';

export interface AttractionCoverProps
	extends CoverLayoutTemplateProps,
		Pick<
			SVSharedCollectionTypeBase,
			'region' | 'rating' | 'category'
		> {}

const AttractionCover = ({
	heading = 2,
	className = '',
	favoritesKey = 'listing',
	region,
	rating,
	category,
	ref,
	...otherProps
}: AttractionCoverProps) => {
	const classes = getClasses({
		classes: ['cover-attraction', ...className.trim().split(' ')],
		cssModules: [styles],
	});
	return (
		<CoverLayoutTemplate
			ref={ref}
			heading={heading}
			sticker={
				category && (
					<Sticker
						className={styles['cover-tag']}
						colorVariant='brand'
						size='small'
						title={category.title}
					/>
				)
			}
			favoritesKey={favoritesKey}
			className={classes}
			{...otherProps}
		>
			{region && (
				<Text
					variant='textXs'
					weight='medium'
				>
					{region.title}
				</Text>
			)}

			{rating && (
				<Rating
					className={styles['cover-rating']}
					rating={rating.rating}
					colorVariant='white'
					ratingLink={rating.link}
					tripAdvisorRatingImageUrl={rating.image}
				/>
			)}
		</CoverLayoutTemplate>
	);
};
export default AttractionCover;
