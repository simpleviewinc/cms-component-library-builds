import React from 'react';
import { faClock } from '@fortawesome/pro-regular-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import CardLayoutTemplate, {
	CardLayoutTemplateProps,
} from './CardLayoutTemplate';
import Icon from '../../Icon';
import Sticker from '../../Sticker';
import styles from '../Card.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

export interface TourCardProps
	extends CardLayoutTemplateProps,
		Pick<
			SVSharedCollectionTypeBase,
			'region' | 'category' | 'rating' | 'duration'
		> {}

const TourCard = ({
	region,
	category,
	duration,
	favoritesKey = 'listing',
	heading = 2,
	className = '',
	ref,
	...otherProps
}: TourCardProps) => {
	const classes = getClasses({
		classes: ['card-tour', ...className.trim().split(' ')],
		cssModules: [styles],
	});
	const hasDetailList = !!region || !!duration;

	return (
		<CardLayoutTemplate
			ref={ref}
			heading={heading}
			sticker={
				category?.title && (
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
					{!!duration && (
						<Text
							className={styles['time-range']}
							variant='textXs'
							weight='medium'
							as='div'
						>
							<Icon
								def={faClock}
								iconSize='sm'
							/>
							<span>{duration}</span>
						</Text>
					)}
				</>
			)}
		</CardLayoutTemplate>
	);
};
export default TourCard;
