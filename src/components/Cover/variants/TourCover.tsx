import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { DataType } from '../../../types/data-types';
import { Text } from '../../Text';
import SlideMedia from '../../SlideMedia';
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
			classes: ['cover-tour', ...className.trim().split(' ')],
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
						hasTripBuilder={data.hasTripBuilder}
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

						{hasDetailList && (
							<>
								{!!data.region && (
									<Text variant='slideMeta'>
										{data.region.title}
									</Text>
								)}

								{!!data.subcats?.length && (
									<TagList
										tags={data.subcats.map(
											(cat) => ({
												title: cat.title,
											}),
										)}
									/>
								)}

								{!!data.time_range && (
									<Text
										className={styles['icon-item']}
										variant='slideMeta'
										as='div'
									>
										<Icon
											name='clock'
											appearance='regular'
										/>
										{data.time_range}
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

export default TourCard;
