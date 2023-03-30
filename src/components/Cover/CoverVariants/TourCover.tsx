import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { DataType } from '../../../types/data-types';
import { Text } from '../../Text';
import SlideMedia from '../../SlideMedia';
import { WrapLink } from '../../Link';
import { List, ListItem } from '../../List';
import TagList from '../../TagList';
import Icon from '../../Icon';
import styles from '../Cover.module.css';

export type TourCardProps = {
	data: DataType;
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const TourCard = forwardRef<HTMLElement, TourCardProps>(
	function TourCard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['cover', 'slide', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const hasDetailList =
			!!data.region ||
			!!data.subcats?.length ||
			!!data.time_range ||
			!!data.rating;

		return (
			<article
				className={classes}
				ref={ref}
				{...otherProps}
			>
				<div className={styles['cover-inner']}>
					<div className={styles.details}>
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

								{!!data.subcats?.length && (
									<ListItem>
										<TagList
											tags={data.subcats.map(
												(cat) => ({
													title: cat.title,
												}),
											)}
										/>
									</ListItem>
								)}

								{!!data.time_range && (
									<ListItem
										className={`${styles['minor-text']} ${styles['icon-item']}`}
									>
										<Icon
											name='clock'
											appearance='regular'
										/>
										{data.time_range}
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
						hasTripBuilder={data.hasTripBuilder}
					/>
				</div>
			</article>
		);
	},
);

export default TourCard;
