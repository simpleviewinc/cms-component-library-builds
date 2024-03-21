import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate, { CoverLayoutTemplateProps } from './CoverLayoutTemplate';
import { Text } from '../../Text';
import LineClamp from '../../LineClamp';
import styles from '../Cover.module.css';

const MediaGalleryCover = forwardRef<HTMLElement, CoverLayoutTemplateProps>(
	function MediaGalleryCover(
		{
			data,
			heading = 2,
			sizeVariant,
			className = '',
			...otherProps
		},
		ref,
	) {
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
				data={data}
				heading={heading}
				sizeVariant={sizeVariant}
				stickerType='media'
				stickerTitle={data.albumCount ? `${data.albumCount}` : undefined}
				{...otherProps}
				className={classes}
			>

				{!!data.description?.trim().length && (
					<LineClamp maxLine={sizeVariant === 'sm' ? 2 : 3}>
						<Text
							className={styles.description}
							variant={sizeVariant === 'sm' ? 'bodySm' : 'bodyMd'}
							weight='medium'
						>
							{data.description}
						</Text>
					</LineClamp>
				)}
			</CoverLayoutTemplate>
		);
	},
);

export default MediaGalleryCover;
