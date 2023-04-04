import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { DataType } from '../../../types/data-types';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import SlideMedia from '../../SlideMedia';
import { WrapLink } from '../../Link';
import styles from '../Cover.module.css';

export type MediaGalleryCardProps = {
	data: DataType;
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const MediaGalleryCard = forwardRef<HTMLElement, MediaGalleryCardProps>(
	function MediaGalleryCard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['cover', 'cover-media-gallery', 'slide', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<article
				className={classes}
				ref={ref}
				{...otherProps}
			>
				{!!data.isDTN && (
					<Text
						as='span'
						variant='slideSponsored'
						className={styles.sponsored}
					>
						Sponsored
					</Text>
				)}

				<div className={styles['cover-inner']}>
					<div className={styles.details}>
						<Text
							className={styles['cover-title']}
							as={`h${heading}`}
							variant='slideTitle'
						>
							<WrapLink link={data.link}>
								{data.title}
							</WrapLink>
						</Text>

						{!!data.credit?.trim().length && (
							<Text variant='slideMeta'>
								Photo Credit: {data.credit}
							</Text>
						)}
					</div>

					<SlideMedia
						asset={{
							defaultSource: {
								imageUrl: data.asset.thumbnail,
							},
						}}
						type={data.asset.type}
						link={data.link}
					/>
				</div>
			</article>
		);
	},
);

export default MediaGalleryCard;
