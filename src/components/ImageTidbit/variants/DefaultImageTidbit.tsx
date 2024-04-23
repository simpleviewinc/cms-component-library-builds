import React, { forwardRef } from 'react';
import ImageTidbitLayoutTemplate, {
	ImageTidbitLayoutTemplateProps,
} from './ImageTidbitLayoutTemplate';
import PhotoCredit from '../../PhotoCredit';
import LineClamp from '../../LineClamp';
import { getClasses } from '../../../lib/componentLib';
import styles from '../ImageTidbit.module.css';

const DefaultImageTidbit = forwardRef<
	HTMLElement,
	ImageTidbitLayoutTemplateProps
>(function DefaultImageTidbit(
	{
		data,
		heading = 2,
		sizeVariant,
		hidePhotoCredit = false,
		className = '',
		...otherProps
	},
	ref,
) {
	const classes = getClasses({
		classes: ['slide', ...className.trim().split(' ')],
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
			{data.description && (
				<LineClamp maxLine={2}>
					<p className={styles.description}>
						{data.description}
					</p>
				</LineClamp>
			)}
			{!hidePhotoCredit && data.credit && data.credit !== '' && (
				<PhotoCredit
					className={styles['photo-credit']}
					variant='uncontained'
					title={data.credit}
				/>
			)}
		</ImageTidbitLayoutTemplate>
	);
});

export default DefaultImageTidbit;
