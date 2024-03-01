import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { DataType } from '../../../types/data-types';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import SlideMedia from '../../SlideMedia';
import styles from '../Cover.module.css';

export type SlideCardProps = {
	data: DataType;
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const SlideCard = forwardRef<HTMLElement, SlideCardProps>(
	function SlideCard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['cover-slide', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<article
				className={classes}
				ref={ref}
				aria-labelledby={`${data._id}_title`}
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
					<SlideMedia
						asset={{
							defaultSource: {
								imageUrl: data.asset.thumbnail,
							},
							altText: data.asset.altText,
							videoSource:
								data.asset.type === 'video'
									? data.asset.videourl
									: undefined,
							videoAltText:
								data.asset.type === 'video'
									? data.asset.altText
									: undefined,
						}}
						type={data.asset.type}
						link={data.link}
					/>

					<div className={styles.details}>
						<Text
							className={styles['cover-title']}
							id={`${data._id}_title`}
							as={`h${heading}`}
							variant='slideTitle'
						>
							{data.title}
						</Text>

						{!!data.description?.trim().length && (
							<Text
								className={styles.description}
								variant='slideBody'
							>
								{data.description}
							</Text>
						)}
					</div>
				</div>
			</article>
		);
	},
);

export default SlideCard;
