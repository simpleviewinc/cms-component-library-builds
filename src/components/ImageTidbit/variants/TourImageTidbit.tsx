import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import ImageTidbitLayoutTemplate, {
	ImageTidbitLayoutTemplateProps,
} from './ImageTidbitLayoutTemplate';
import Icon from '../../Icon';
import styles from '../ImageTidbit.module.css';

const TourImageTidbit = forwardRef<
	HTMLElement,
	ImageTidbitLayoutTemplateProps
>(function TourImageTidbit(
	{ data, heading = 2, sizeVariant, className = '', ...otherProps },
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
			sizeVariant={sizeVariant}
			ref={ref}
			{...otherProps}
		>
			{data.region && data.region.title && (
				<p
					className={`${styles['meta-text']} ${styles.region}`}
				>
					{data.region.title}
				</p>
			)}
			{data.time_range && (
				<span
					className={`${styles['meta-text']} ${styles['icon-text']} ${styles['time-range']}`}
				>
					<Icon
						className={styles['time-range-icon']}
						appearance='regular'
						iconSize='sm'
						name='clock'
						widthType='fixed'
					/>
					<span>{data.time_range}</span>
				</span>
			)}
		</ImageTidbitLayoutTemplate>
	);
});

export default TourImageTidbit;
