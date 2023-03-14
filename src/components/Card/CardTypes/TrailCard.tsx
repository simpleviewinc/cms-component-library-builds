import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { CategoryType, DistanceType } from '../types';
import { Text } from '../../Text';
import SlideMedia, { AssetType } from '../../SlideMedia';
import { WrapLink, LinkAsset } from '../../Link';
import { List, ListItem } from '../../List';
import TagList from '../../TagList';
import Difficulty, { DifficultyLevel } from '../../Difficulty';
import Icon from '../../Icon';
import styles from '../Card.module.css';

export type TrailCardProps = {
	data: {
		asset: AssetType;
		title: string;
		link?: LinkAsset;
		difficulty?: keyof typeof DifficultyLevel;
		region?: string;
		categories?: CategoryType[];
		distance?: DistanceType;
		sponsored?: boolean;
	};
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const TrailCard = forwardRef<HTMLElement, TrailCardProps>(
	function TrailCard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['card', 'slide', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const hasDetailList = [
			!!data.region?.trim().length,
			!!data.categories?.length,
			!!data.distance,
		].some((item) => item);

		return (
			<article
				className={classes}
				ref={ref}
				{...otherProps}
			>
				{!!data.sponsored && (
					<Text
						as='span'
						className={`${styles['minor-text']} ${styles.sponsored}`}
					>
						Sponsored
					</Text>
				)}

				<div className={styles['card-inner']}>
					<div className={styles.details}>
						{!!data.difficulty && (
							<Difficulty
								className={styles['card-difficulty']}
								level={data.difficulty}
							/>
						)}

						<Text
							className={styles['card-title']}
							as={`h${heading}`}
							variant={`heading${heading}`}
						>
							<WrapLink link={data.link}>
								{data.title}
							</WrapLink>
						</Text>

						{hasDetailList && (
							<List className={styles['card-list']}>
								{!!data.region?.trim().length && (
									<ListItem
										className={styles['minor-text']}
									>
										{data.region}
									</ListItem>
								)}

								{!!data.categories?.length && (
									<ListItem>
										<TagList
											tags={data.categories.map(
												(cat) => ({
													title: cat.name,
												}),
											)}
										/>
									</ListItem>
								)}

								{!!data.distance && (
									<ListItem
										className={`${styles['minor-text']} ${styles['icon-item']}`}
									>
										<Icon name='person-hiking' />
										{`${data.distance.distance} ${data.distance.units}`}
									</ListItem>
								)}
							</List>
						)}
					</div>

					<SlideMedia
						asset={data.asset}
						link={data.link}
					/>
				</div>
			</article>
		);
	},
);

export default TrailCard;
