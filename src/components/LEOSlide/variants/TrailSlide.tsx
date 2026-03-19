import React from 'react';
import { faPersonHiking } from '@fortawesome/sharp-regular-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout, {
	LEOSlideLayoutProps,
} from '../layout/LEOSlideLayout';
import { Text } from '../../Text';
import DifficultySticker from '../../DifficultySticker';
import Icon from '../../Icon';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
import trailStyles from './TrailSlide.module.css';
import styles from '../LEOSlide.module.css';

type TrailSlideProps = LEOSlideLayoutProps &
	Pick<
		SVSharedCollectionTypeBase,
		'difficulty' | 'region' | 'category' | 'distance'
	>;

const TrailSlide = ({
	difficulty,
	region,
	category,
	distance,
	className = '',
	...otherProps
}: TrailSlideProps) => {
	const classes = getClasses({
		classes: [
			'leo-slide-trail',
			'trail',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<LEOSlideLayout
			favoritesKey='trail'
			{...otherProps}
			className={classes}
			stickerContent={
				difficulty && <DifficultySticker level={difficulty} />
			}
		>
			{region && (
				<Text
					className={styles['meta-text']}
					as='p'
					variant='textSm'
					weight='medium'
				>
					{region.title}
				</Text>
			)}
			{category && (
				<Text
					className={`${styles['meta-text']} ${trailStyles['hide-on-mobile']}`}
					as='p'
					variant='textSm'
					weight='medium'
				>
					{category.title}
				</Text>
			)}
			{distance && (
				<div className={styles['meta-wrapper']}>
					<Icon
						def={faPersonHiking}
						iconSize='sm'
						widthType='fixed'
					/>
					<Text
						className={styles['meta-text']}
						as='p'
						variant='textSm'
						weight='medium'
					>
						{distance}
					</Text>
				</div>
			)}
		</LEOSlideLayout>
	);
};

export default TrailSlide;
