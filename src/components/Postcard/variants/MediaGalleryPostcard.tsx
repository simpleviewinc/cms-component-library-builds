import React, { forwardRef } from 'react';
import { faCamera } from '@fortawesome/pro-regular-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent } from '../../../types/shared';
import { Text } from '../../Text';
import Sticker from '../../Sticker';
import PostcardLayout, {
	PostcardLayoutProps,
} from '../layout/PostcardLayout';
import LineClamp from '../../LineClamp';
import styles from './MediaGalleryPostcard.module.css';

export type MediaGalleryPostcardProps = SVComponent &
	Omit<PostcardLayoutProps, 'slideType'> &
	React.HTMLAttributes<HTMLElement>;

const MediaGalleryPostcard = forwardRef<
	HTMLDivElement,
	MediaGalleryPostcardProps
>(function MediaGalleryPostcard(
	{ data, heading = 2, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: [
			'postcard-media-gallery',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});
	const stickerTitle = data.albumCount
		? `${data.albumCount}`
		: undefined;
	const stickerSRTitle = `${stickerTitle} ${
		stickerTitle === '1' ? 'Photo' : 'Photos'
	}`;
	const stickerOverlay = (
		<div className={styles['postcard-media-tag-wrapper']}>
			<p
				className='sr-only'
				id='postcard-media-count'
			>
				{stickerSRTitle}
			</p>
			<Sticker
				role='img'
				aria-labelledby='postcard-media-count'
				className={styles['postcard-media-tag']}
				startIcon={{
					def: faCamera,
				}}
				colorVariant='dark'
				size='large'
				title={stickerTitle}
			/>
		</div>
	);

	return (
		<PostcardLayout
			ref={ref}
			className={classes}
			data={data}
			slideType='mediagallery'
			stickerOverlay={
				stickerTitle !== undefined && stickerOverlay
			}
			hidePhotoCredit
			heading={heading}
			{...otherProps}
		>
			<div className={styles['text-content']}>
				{!!data.description && (
					<LineClamp maxLine={2}>
						<Text
							className={styles.description}
							variant='bodySm'
							weight='medium'
						>
							{data.description}
						</Text>
					</LineClamp>
				)}
			</div>
		</PostcardLayout>
	);
});

export default MediaGalleryPostcard;
