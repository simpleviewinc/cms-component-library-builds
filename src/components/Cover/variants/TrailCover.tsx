import React from 'react';
import { faPersonHiking } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate, {
	CoverLayoutTemplateProps,
} from './CoverLayoutTemplate';
import { Text } from '../../Text';
import Icon from '../../Icon';
import styles from '../Cover.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
import DifficultySticker from '../../DifficultySticker';

export interface TrailCoverProps
	extends CoverLayoutTemplateProps,
		Pick<
			SVSharedCollectionTypeBase,
			'difficulty' | 'region' | 'distance'
		> {}

const TrailCover = ({
	heading = 2,
	className = '',
	favoritesKey = 'trail',
	region,
	distance,
	difficulty,
	ref,
	...otherProps
}: TrailCoverProps) => {
	const classes = getClasses({
		classes: ['cover-trail', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<CoverLayoutTemplate
			ref={ref}
			heading={heading}
			sticker={
				difficulty && (
					<DifficultySticker
						className={styles['cover-tag']}
						level={difficulty}
					/>
				)
			}
			favoritesKey={favoritesKey}
			{...otherProps}
			className={classes}
		>
			{region && (
				<Text
					variant='textXs'
					weight='medium'
				>
					{region.title}
				</Text>
			)}

			{distance && (
				<Text
					as='div'
					className={styles['icon-item']}
					variant='textXs'
					weight='medium'
				>
					<Icon
						def={faPersonHiking}
						iconSize='sm'
						widthType='fixed'
					/>
					{distance}
				</Text>
			)}
		</CoverLayoutTemplate>
	);
};
export default TrailCover;
