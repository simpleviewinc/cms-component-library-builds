import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate, {
	CoverLayoutTemplateProps,
} from './CoverLayoutTemplate';
import { Text } from '../../Text';
import Rating from '../../Rating';
import styles from '../Cover.module.css';
import type { SVSharedCollectionTypeBase } from '../../../types/shared';
import Sticker from '../../Sticker';

export interface LodgingCoverProps
	extends CoverLayoutTemplateProps,
		Pick<
			SVSharedCollectionTypeBase,
			'region' | 'rating' | 'category'
		> {}

const LodgingCover = ({
	heading = 2,
	className = '',
	favoritesKey = 'listing',
	region,
	rating,
	category,
	ref,
	...otherProps
}: LodgingCoverProps) => {
	const classes = getClasses({
		classes: ['cover-lodging', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<CoverLayoutTemplate
			ref={ref}
			heading={heading}
			sticker={
				region && (
					<Sticker
						className={styles['cover-tag']}
						colorVariant='brand'
						size='small'
						title={region.title}
					/>
				)
			}
			favoritesKey={favoritesKey}
			{...otherProps}
			className={classes}
		>
			{category && (
				<Text
					variant='textXs'
					weight='medium'
				>
					{category.title}
				</Text>
			)}

			{rating && (
				<Rating
					className={styles['cover-rating']}
					rating={rating.rating}
					colorVariant='white'
					tripAdvisorRatingImageUrl={rating.image}
					ratingLink={rating.link}
				/>
			)}
		</CoverLayoutTemplate>
	);
};
export default LodgingCover;
