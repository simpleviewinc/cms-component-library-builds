import React from 'react';
import { faCamera } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import { injectDangerousHtml } from '../../../utils/utils';
import CardLayoutTemplate, {
	CardLayoutTemplateProps,
} from './CardLayoutTemplate';
import LineClamp from '../../LineClamp';
import AlbumCount from '../../AlbumCount';
import Sticker from '../../Sticker';
import styles from '../Card.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

export interface MediaGalleryCardProps
	extends CardLayoutTemplateProps,
		Pick<
			SVSharedCollectionTypeBase,
			'description' | 'albumCount'
		> {}

const MediaGalleryCard = ({
	albumCount,
	description,
	heading = 2,
	className = '',
	ref,
	...otherProps
}: MediaGalleryCardProps) => {
	const classes = getClasses({
		classes: ['card-media-gallery', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<CardLayoutTemplate
			ref={ref}
			heading={heading}
			sticker={
				<AlbumCount albumCount={albumCount}>
					{(count: number) => (
						<Sticker
							aria-hidden='true'
							className={styles['card-media-tag']}
							startIcon={{
								def: faCamera,
							}}
							colorVariant='dark'
							size='large'
							title={String(count)}
						/>
					)}
				</AlbumCount>
			}
			{...otherProps}
			className={classes}
		>
			{description && (
				<LineClamp maxLine={3}>
					<Text
						className={styles.description}
						variant='bodySm'
						weight='medium'
						{...injectDangerousHtml(description)}
					/>
				</LineClamp>
			)}
		</CardLayoutTemplate>
	);
};
export default MediaGalleryCard;
