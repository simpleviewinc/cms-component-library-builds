import React from 'react';
import { faClock } from '@fortawesome/pro-regular-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import ImageTidbitLayoutTemplate, {
	ImageTidbitLayoutTemplateProps,
} from './ImageTidbitLayoutTemplate';
import Icon from '../../Icon';
import { Text } from '../../Text';
import styles from '../ImageTidbit.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

export interface TourImageTidbitProps
	extends ImageTidbitLayoutTemplateProps,
		Pick<SVSharedCollectionTypeBase, 'region' | 'duration'> {}

const TourImageTidbit = ({
	heading = 2,
	className = '',
	favoritesKey = 'listing',
	region,
	duration,
	ref,
	...otherProps
}: TourImageTidbitProps) => {
	const classes = getClasses({
		classes: ['tour', ...className.trim().split(' ')],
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
					variant='textMd'
					weight='medium'
				>
					{region.title}
				</Text>
			)}
			{duration && (
				<span
					className={`${styles['meta-text']} ${styles['icon-text']} ${styles['time-range']}`}
				>
					<Icon
						def={faClock}
						className={styles['time-range-icon']}
						iconSize='sm'
						widthType='inherit'
					/>
					<Text
						as='span'
						variant='textSm'
						weight='medium'
					>
						{duration}
					</Text>
				</span>
			)}
		</ImageTidbitLayoutTemplate>
	);
};

export default TourImageTidbit;
