import React from 'react';
import { faCamera } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate, {
	CoverLayoutTemplateProps,
} from './CoverLayoutTemplate';
import { Text } from '../../Text';
import LineClamp from '../../LineClamp';
import { injectDangerousHtml } from '../../../utils/utils';
import AlbumCount from '../../AlbumCount';
import Sticker from '../../Sticker';
import type { SVSharedCollectionTypeBase } from '../../../types/shared';
import styles from '../Cover.module.css';

export interface MediaGalleryCoverProps
	extends CoverLayoutTemplateProps,
		Pick<
			SVSharedCollectionTypeBase,
			'description' | 'albumCount'
		> {}

const MediaGalleryCover = ({
	heading = 2,
	className = '',
	albumCount,
	description,
	ref,
	...otherProps
}: MediaGalleryCoverProps) => {
	const classes = getClasses({
		classes: [
			'cover-media-gallery',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<CoverLayoutTemplate
			ref={ref}
			heading={heading}
			sticker={
				<AlbumCount albumCount={albumCount}>
					{(count) => (
						<Sticker
							aria-hidden='true'
							className={styles['cover-media-tag']}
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
				<Text
					className={styles.description}
					variant='bodyXs'
					weight='medium'
				>
					<LineClamp maxLine={2}>
						<Text
							as='span'
							{...injectDangerousHtml(description)}
						/>
					</LineClamp>
				</Text>
			)}
		</CoverLayoutTemplate>
	);
};
export default MediaGalleryCover;
