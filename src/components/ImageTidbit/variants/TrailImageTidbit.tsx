import React, { forwardRef } from 'react';
import ImageTidbitLayoutTemplate, {
	ImageTidbitLayoutTemplateProps,
} from './ImageTidbitLayoutTemplate';
import Icon from '../../Icon';
import { getClasses } from '../../../lib/componentLib';
import styles from '../ImageTidbit.module.css';

const TrailImageTidbit = forwardRef<
	HTMLElement,
	ImageTidbitLayoutTemplateProps
>(function TrailImageTidbit(
	{ data, heading = 2, sizeVariant, className = '', ...otherProps },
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
			sizeVariant={sizeVariant}
			ref={ref}
			{...otherProps}
		>
			{!!data.region && (
				<p
					className={`${styles['meta-text']} ${styles.region}`}
				>
					{data.region.title}
				</p>
			)}
			{!!data.distance && (
				<div
					className={`${styles['meta-text']} ${styles['icon-text']} ${styles.distance}`}
				>
					<Icon
						className={styles['trail-icon']}
						name='person-hiking'
						iconSize='sm'
						widthType='fixed'
					/>
					<span>{data.distance}</span>
				</div>
			)}
		</ImageTidbitLayoutTemplate>
	);
});

export default TrailImageTidbit;
