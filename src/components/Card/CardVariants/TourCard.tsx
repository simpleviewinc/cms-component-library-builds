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
import Image from '../../Image';
import styles from '../Card.module.css';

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
			classes: ['card', 'slide', ...className.trim().split(' ')],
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
				{!!data.isDTN && (
					<Text
						as='span'
						className={`${styles['minor-text']} ${styles.sponsored}`}
					>
						Sponsored
					</Text>
				)}

				<div className={styles['card-inner']}>
					<div className={styles.details}>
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

								{!!data.rating && (
									<ListItem className={styles.rating}>
										<WrapLink
											link={{
												url: data.rating.link,
												target: '_blank',
											}}
										>
											<Image
												defaultSource={{
													imageUrl:
														data.rating
															.image,
												}}
												alt={`${data.rating.rating} star rating`}
											/>
										</WrapLink>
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
