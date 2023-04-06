import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { DataType } from '../../../types/data-types';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import SlideMedia from '../../SlideMedia';
import { WrapLink } from '../../Link';
import styles from '../Card.module.css';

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
			classes: [
				'card-media-gallery',
				...className.trim().split(' '),
			],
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

				<div className={styles['card-inner']}>
					<div className={styles.details}>
						<Text
							className={styles['card-title']}
							as={`h${heading}`}
							variant='slideTitle'
						>
							<WrapLink
								link={data.link}
								className={styles['card-link']}
							>
								{data.title}
							</WrapLink>
						</Text>

						{!!data.description?.trim().length && (
							<Text
								className={styles.description}
								variant='slideBody'
							>
								{data.description}
							</Text>
						)}

						{!!data.credit?.trim().length && (
							<Text
								as='span'
								variant='slideMeta'
							>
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
					/>
				</div>
			</article>
		);
	},
);

export default MediaGalleryCard;
