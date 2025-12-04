import React, { forwardRef } from 'react';
import { faPersonHiking } from '@fortawesome/pro-solid-svg-icons';
import ImageTidbitLayoutTemplate, {
	ImageTidbitLayoutTemplateProps,
} from './ImageTidbitLayoutTemplate';
import Icon from '../../Icon';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import styles from '../ImageTidbit.module.css';

const TrailImageTidbit = forwardRef<
	HTMLElement,
	ImageTidbitLayoutTemplateProps
>(function TrailImageTidbit(
	{ data, heading = 2, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: ['trail', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<ImageTidbitLayoutTemplate
			className={classes}
			data={data}
			heading={heading}
			ref={ref}
			{...otherProps}
		>
			{!!data.region && (
				<Text
					className={`${styles['meta-text']} ${styles.region}`}
					variant='textMd'
					weight='medium'
				>
					{data.region.title}
				</Text>
			)}
			{!!data.distance && (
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
						{data.distance}
					</Text>
				</div>
			)}
		</ImageTidbitLayoutTemplate>
	);
});

export default TrailImageTidbit;
