import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { DataType } from '../../../types/data-types';
import { Text } from '../../Text';
import SlideMedia from '../../SlideMedia';
import TagList from '../../TagList';
import DifficultySticker from '../../DifficultySticker';
import Icon from '../../Icon';
import styles from '../Cover.module.css';

export type TrailCardProps = {
	data: DataType;
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const TrailCard = forwardRef<HTMLElement, TrailCardProps>(
	function TrailCard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['cover-trail', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const hasDetailList =
			!!data.region || !!data.tags?.length || !!data.distance;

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
						}}
						type={data.asset.type}
						link={data.link}
					/>

					<div className={styles.details}>
						{!!data.difficulty && (
							<DifficultySticker
								className={styles['cover-difficulty']}
								level={data.difficulty}
							/>
						)}

						<Text
							className={styles['cover-title']}
							id={`${data._id}_title`}
							as={`h${heading}`}
							variant='slideTitle'
						>
							{data.title}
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
				</div>
			</article>
		);
	},
);

export default TrailCard;
