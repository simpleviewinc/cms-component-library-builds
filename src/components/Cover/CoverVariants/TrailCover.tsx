import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { DataType } from '../../../types/data-types';
import { Text } from '../../Text';
import SlideMedia from '../../SlideMedia';
import { WrapLink } from '../../Link';
import { List, ListItem } from '../../List';
import TagList from '../../TagList';
import Difficulty from '../../Difficulty';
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
			classes: ['cover', 'slide', ...className.trim().split(' ')],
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
				<div className={styles['cover-inner']}>
					<div className={styles.details}>
						{!!data.difficulty && (
							<Difficulty
								className={styles['cover-difficulty']}
								level={data.difficulty}
							/>
						)}

						<Text
							className={styles['cover-title']}
							as={`h${heading}`}
							variant={`heading${heading}`}
						>
							<WrapLink link={data.link}>
								{data.title}
							</WrapLink>
						</Text>

						{hasDetailList && (
							<List className={styles['cover-list']}>
								{!!data.region && (
									<ListItem
										className={styles['minor-text']}
									>
										{data.region.title}
									</ListItem>
								)}

								{!!data.tags?.length && (
									<ListItem>
										<TagList
											tags={data.tags.map(
												(tag) => ({
													title: tag.title,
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
										{data.distance}
									</ListItem>
								)}
							</List>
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

export default TrailCard;
