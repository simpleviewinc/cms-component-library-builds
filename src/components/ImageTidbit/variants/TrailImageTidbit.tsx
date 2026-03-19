import React from 'react';
import { faPersonHiking } from '@fortawesome/pro-solid-svg-icons';
import ImageTidbitLayoutTemplate, {
	ImageTidbitLayoutTemplateProps,
} from './ImageTidbitLayoutTemplate';
import Icon from '../../Icon';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import styles from '../ImageTidbit.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

export interface TrailImageTidbitProps
	extends ImageTidbitLayoutTemplateProps,
		Pick<SVSharedCollectionTypeBase, 'region' | 'distance'> {}

const TrailImageTidbit = ({
	heading = 2,
	className = '',
	favoritesKey = 'trail',
	region,
	distance,
	ref,
	...otherProps
}: TrailImageTidbitProps) => {
	const classes = getClasses({
		classes: ['trail', ...className.trim().split(' ')],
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
			{distance && (
				<div
					className={`${styles['meta-text']} ${styles['icon-text']} ${styles.distance}`}
				>
					<Icon
						def={faPersonHiking}
						className={styles['trail-icon']}
						widthType='inherit'
					/>
					<Text
						as='span'
						variant='textMd'
					>
						{distance}
					</Text>
				</div>
			)}
		</ImageTidbitLayoutTemplate>
	);
};

export default TrailImageTidbit;
