import React, { forwardRef } from 'react';
import { faClock } from '@fortawesome/pro-regular-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import ImageTidbitLayoutTemplate, {
	ImageTidbitLayoutTemplateProps,
} from './ImageTidbitLayoutTemplate';
import Icon from '../../Icon';
import { Text } from '../../Text';
import styles from '../ImageTidbit.module.css';

const TourImageTidbit = forwardRef<
	HTMLElement,
	ImageTidbitLayoutTemplateProps
>(function TourImageTidbit(
	{ data, heading = 2, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: ['tour', ...className.trim().split(' ')],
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
			{data.region && data.region.title && (
				<Text
					className={`${styles['meta-text']} ${styles.region}`}
					variant='textMd'
					weight='medium'
				>
					{data.region.title}
				</Text>
			)}
			{data.time_range && (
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
						{data.time_range}
					</Text>
				</span>
			)}
		</ImageTidbitLayoutTemplate>
	);
});

export default TourImageTidbit;
