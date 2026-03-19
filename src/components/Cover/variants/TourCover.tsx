import React from 'react';
import { faClock } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate, {
	CoverLayoutTemplateProps,
} from './CoverLayoutTemplate';
import { Text } from '../../Text';
import Icon from '../../Icon';
import styles from '../Cover.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
import Sticker from '../../Sticker';

export interface TourCoverProps
	extends CoverLayoutTemplateProps,
		Pick<
			SVSharedCollectionTypeBase,
			'category' | 'region' | 'duration'
		> {}

const TourCover = ({
	heading = 2,
	className = '',
	favoritesKey = 'listing',
	category,
	region,
	duration,
	ref,
	...otherProps
}: TourCoverProps) => {
	const classes = getClasses({
		classes: ['cover-tour', ...className.trim().split(' ')],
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
			{...otherProps}
			className={classes}
		>
			{region && (
				<Text
					as='p'
					variant='textXs'
					weight='medium'
				>
					{region.title}
				</Text>
			)}
			{duration && (
				<Text
					as='div'
					className={styles['icon-item']}
					variant='textXs'
					weight='medium'
				>
					<Icon
						def={faClock}
						iconSize='sm'
						widthType='fixed'
					/>
					{duration}
				</Text>
			)}
		</CoverLayoutTemplate>
	);
};
export default TourCover;
