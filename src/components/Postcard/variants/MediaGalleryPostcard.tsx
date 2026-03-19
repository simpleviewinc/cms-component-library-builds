import React from 'react';
import { faCamera } from '@fortawesome/pro-regular-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import { injectDangerousHtml } from '../../../utils/utils';
import AlbumCount from '../../AlbumCount';
import Sticker from '../../Sticker';
import PostcardLayout, {
	PostcardLayoutProps,
} from '../layout/PostcardLayout';
import LineClamp from '../../LineClamp';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
import styles from './MediaGalleryPostcard.module.css';

export interface MediaGalleryPostcardProps
	extends PostcardLayoutProps,
		Pick<
			SVSharedCollectionTypeBase,
			'albumCount' | 'description'
		> {}

const MediaGalleryPostcard = ({
	heading = 2,
	className = '',
	albumCount,
	description,
	ref,
	...otherProps
}: MediaGalleryPostcardProps) => {
	const classes = getClasses({
		classes: [
			'mediagallery',
			'postcard-media-gallery',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<PostcardLayout
			ref={ref}
			className={classes}
			stickerOverlay={
				<AlbumCount
					albumCount={albumCount}
					labelId='postcard-media-count'
				>
					{(count) => (
						<div
							className={
								styles['postcard-media-tag-wrapper']
							}
						>
							<Sticker
								role='img'
								aria-labelledby='postcard-media-count'
								className={styles['postcard-media-tag']}
								startIcon={{
									def: faCamera,
								}}
								colorVariant='dark'
								size='large'
								title={String(count)}
							/>
						</div>
					)}
				</AlbumCount>
			}
			hidePhotoCredit
			heading={heading}
			{...otherProps}
		>
			<div className={styles['text-content']}>
				{description && (
					<LineClamp maxLine={2}>
						<Text
							className={styles.description}
							variant='bodySm'
							weight='medium'
							{...injectDangerousHtml(description)}
						/>
					</LineClamp>
				)}
			</div>
		</PostcardLayout>
	);
};

export default MediaGalleryPostcard;
