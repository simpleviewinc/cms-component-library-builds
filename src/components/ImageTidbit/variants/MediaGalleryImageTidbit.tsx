import React, { forwardRef } from 'react';
import ImageTidbitLayoutTemplate, {
	ImageTidbitLayoutTemplateProps,
} from './ImageTidbitLayoutTemplate';
import LineClamp from '../../LineClamp';
import Icon from '../../Icon';
import { getClasses } from '../../../lib/componentLib';
import styles from '../ImageTidbit.module.css';

const MediaGalleryImageTidbit = forwardRef<
	HTMLElement,
	ImageTidbitLayoutTemplateProps
>(function DefaultTidbit(
	{ data, heading = 2, sizeVariant, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: ['slide', ...className.trim().split(' ')],
		cssModules: [styles],
	});
	const stickerTitle =
		data.asset && data.albumCount
			? `${data.albumCount}`
			: undefined;
	return (
		<ImageTidbitLayoutTemplate
			className={classes}
			data={data}
			heading={heading}
			sizeVariant={sizeVariant}
			ref={ref}
			{...otherProps}
		>
			{data.asset && data.albumCount && (
				<>
					<p className='sr-only'>
						{stickerTitle}{' '}
						{stickerTitle === '1' ? 'Photo' : 'Photos'}
					</p>
					<div
						className={`${styles['meta-text']} ${styles['icon-text']} ${styles['media-tag']}`}
					>
						<Icon
							className={styles['mg-camera-icon']}
							name='camera'
							appearance='regular'
							iconSize={sizeVariant}
							widthType='fixed'
						/>
						{data.albumCount}
					</div>
				</>
			)}
			{data.description && (
				<LineClamp maxLine={2}>
					<p className={styles.description}>
						{data.description}
					</p>
				</LineClamp>
			)}
		</ImageTidbitLayoutTemplate>
	);
});

export default MediaGalleryImageTidbit;
