import React, { forwardRef } from 'react';
import ImageTidbitLayoutTemplate, {
	ImageTidbitLayoutTemplateProps,
} from './ImageTidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import Rating from '../../Rating';
import styles from '../ImageTidbit.module.css';

const LodgingImageTidbit = forwardRef<
	HTMLElement,
	ImageTidbitLayoutTemplateProps
>(function LodgingImageTidbit(
	{ data, heading = 2, sizeVariant, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: ['accommodation', ...className.trim().split(' ')],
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
			{data.subcats && (
				<p
					className={`${styles['meta-text']} ${styles.category}`}
				>
					{data.subcats[0].title}
				</p>
			)}
			{data.rating && (
				<Rating
					className={styles.rating}
					rating={data.rating.rating}
					ratingLink={data.rating.link}
					ratingType='tripAdvisor'
					colorVariant='black'
				/>
			)}
		</ImageTidbitLayoutTemplate>
	);
});

export default LodgingImageTidbit;
