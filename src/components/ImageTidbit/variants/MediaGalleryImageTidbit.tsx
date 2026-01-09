import React, { forwardRef } from 'react';
import { faCamera } from '@fortawesome/pro-regular-svg-icons';
import ImageTidbitLayoutTemplate, {
	ImageTidbitLayoutTemplateProps,
} from './ImageTidbitLayoutTemplate';
import LineClamp from '../../LineClamp';
import Icon from '../../Icon';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import styles from '../ImageTidbit.module.css';

const MediaGalleryImageTidbit = forwardRef<
	HTMLElement,
	ImageTidbitLayoutTemplateProps
>(function DefaultTidbit(
	{ data, heading = 2, className = '', ...otherProps },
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
							def={faCamera}
							className={styles['mg-camera-icon']}
							iconSize='sm'
							widthType='inherit'
						/>
						<Text
							variant='textSm'
							as='span'
						>
							{data.albumCount}
						</Text>
					</div>
				</>
			)}
			{data.description && (
				<LineClamp maxLine={2}>
					<Text
						className={styles.description}
						variant='bodySm'
					>
						{data.description}
					</Text>
				</LineClamp>
			)}
		</ImageTidbitLayoutTemplate>
	);
});

export default MediaGalleryImageTidbit;
