import React from 'react';
import { faPersonHiking } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import Icon from '../../Icon';
import DifficultySticker from '../../DifficultySticker';
import PostcardLayout, {
	PostcardLayoutProps,
} from '../layout/PostcardLayout';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
import styles from './TrailPostcard.module.css';

export interface TrailPostcardProps
	extends PostcardLayoutProps,
		Pick<
			SVSharedCollectionTypeBase,
			'difficulty' | 'region' | 'distance'
		> {}

const TrailPostcard = ({
	heading = 2,
	className = '',
	favoritesKey = 'trail',
	difficulty,
	region,
	distance,
	ref,
	...otherProps
}: TrailPostcardProps) => {
	const classes = getClasses({
		classes: [
			'trail',
			'postcard-trail',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<PostcardLayout
			ref={ref}
			className={classes}
			subtitle={
				difficulty && (
					<DifficultySticker
						className={styles.difficulty}
						level={difficulty}
					/>
				)
			}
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
				{distance && (
					<Text
						className={styles.distance}
						variant='textSm'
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
			</div>
		</PostcardLayout>
	);
};

export default TrailPostcard;
