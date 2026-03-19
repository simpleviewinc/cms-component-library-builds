import React from 'react';
import { faCamera } from '@fortawesome/pro-regular-svg-icons';
import ImageTidbitLayoutTemplate, {
	ImageTidbitLayoutTemplateProps,
} from './ImageTidbitLayoutTemplate';
import LineClamp from '../../LineClamp';
import Icon from '../../Icon';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import { injectDangerousHtml } from '../../../utils/utils';
import AlbumCount from '../../AlbumCount';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
import styles from '../ImageTidbit.module.css';

export interface MediaGalleryImageTidbitProps
	extends ImageTidbitLayoutTemplateProps,
		Pick<
			SVSharedCollectionTypeBase,
			'albumCount' | 'description'
		> {}

const MediaGalleryImageTidbit = ({
	heading = 2,
	className = '',
	albumCount,
	description,
	ref,
	...otherProps
}: MediaGalleryImageTidbitProps) => {
	const classes = getClasses({
		classes: ['slide', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<ImageTidbitLayoutTemplate
			className={classes}
			heading={heading}
			ref={ref}
			{...otherProps}
		>
			<AlbumCount albumCount={albumCount}>
				{(count) => (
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
							{count}
						</Text>
					</div>
				)}
			</AlbumCount>
			{description && (
				<LineClamp maxLine={2}>
					<Text
						className={styles.description}
						variant='bodySm'
						{...injectDangerousHtml(description)}
					/>
				</LineClamp>
			)}
		</ImageTidbitLayoutTemplate>
	);
};

export default MediaGalleryImageTidbit;
