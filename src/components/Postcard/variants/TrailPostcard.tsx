import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { DataType } from '../../../types/data-types';
import { Text } from '../../Text';
import SlideMedia from '../../SlideMedia';
import { WrapLink } from '../../Link';
import TagList from '../../TagList';
import Difficulty from '../../Difficulty';
import Icon from '../../Icon';
import styles from '../Postcard.module.css';
import { PostcardVariants, aspectRatios } from '../Postcard.types';

export type TrailPostcardProps = {
	data: DataType;
	heading?: HeadingType;
	variant: keyof typeof PostcardVariants;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const TrailPostcard = forwardRef<HTMLElement, TrailPostcardProps>(
	function TrailPostcard(
		{ data, heading = 2, className = '', variant, ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['postcard-trail', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const hasDetailList =
			!!data.region || !!data.tags?.length || !!data.distance;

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

				<div className={styles['postcard-inner']}>
					<div className={styles.details}>
						{!!data.difficulty && (
							<Difficulty
								className={
									styles['postcard-difficulty']
								}
								level={data.difficulty}
							/>
						)}
						<Text
							className={styles['postcard-title']}
							as={`h${heading}`}
							variant='slideTitle'
						>
							<WrapLink link={data.link}>
								{data.title}
							</WrapLink>
						</Text>
						{hasDetailList && (
							<>
								{!!data.region && (
									<Text variant='slideMeta'>
										{data.region.title}
									</Text>
								)}
								{!!data.tags?.length && (
									<TagList
										tags={data.tags.map((tag) => ({
											title: tag.title,
										}))}
									/>
								)}
								{!!data.distance && (
									<Text
										className={styles['icon-item']}
										variant='slideMeta'
									>
										<Icon name='person-hiking' />
										{data.distance}
									</Text>
								)}
							</>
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
						aspectRatio={aspectRatios[variant]}
					/>
				</div>
			</article>
		);
	},
);

export default TrailPostcard;
