import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import CardLayoutTemplate, { CardLayoutTemplateProps } from './CardLayoutTemplate';
import LineClamp from '../../LineClamp';
import styles from '../Card.module.css';

const MediaGalleryCard = forwardRef<HTMLElement, CardLayoutTemplateProps>(
	function MediaGalleryCard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: [
				'card-media-gallery',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		return (
			<CardLayoutTemplate
				ref={ref}
				data={data}
				heading={heading}
				stickerType={data.asset ? 'media' : 'none'} // TODO: This is not hooked up correctly due to bad data
				stickerTitle={data.asset ? '52' : undefined}
				{...otherProps}
				className={classes}
			>
				{!!data.description?.trim().length && (
					<LineClamp maxLine={3}>
						<Text
							className={styles.description}
							variant='bodySm'
							weight='medium'
						>
							{data.description}
						</Text>
					</LineClamp>
				)}
			</CardLayoutTemplate>
		);
	},
);

export default MediaGalleryCard;
