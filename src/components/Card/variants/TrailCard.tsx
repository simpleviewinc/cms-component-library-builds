import React from 'react';
import { faPersonHiking } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import CardLayoutTemplate, {
	CardLayoutTemplateProps,
} from './CardLayoutTemplate';
import Icon from '../../Icon';
import DifficultySticker from '../../DifficultySticker';
import styles from '../Card.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

export interface TrailCardProps
	extends CardLayoutTemplateProps,
		Pick<
			SVSharedCollectionTypeBase,
			'difficulty' | 'region' | 'distance'
		> {}

const TrailCard = ({
	difficulty,
	region,
	distance,
	favoritesKey = 'trail',
	heading = 2,
	className = '',
	ref,
	...otherProps
}: TrailCardProps) => {
	const classes = getClasses({
		classes: ['card-trail', ...className.trim().split(' ')],
		cssModules: [styles],
	});
	const hasDetailList = !!region || !!distance;

	return (
		<CardLayoutTemplate
			ref={ref}
			heading={heading}
			sticker={
				difficulty && (
					<DifficultySticker
						className={styles['card-tag']}
						level={difficulty}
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
					{!!distance && (
						<Text
							className={styles.distance}
							variant='textXs'
							weight='medium'
							as='div'
						>
							<Icon
								def={faPersonHiking}
								iconSize='sm'
							/>
							<span className={styles['icon-item']}>
								{distance}
							</span>
						</Text>
					)}
				</>
			)}
		</CardLayoutTemplate>
	);
};
export default TrailCard;
