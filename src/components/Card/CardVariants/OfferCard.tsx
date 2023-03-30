import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { DataType } from '../../../types/data-types';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import SlideMedia from '../../SlideMedia';
import { WrapLink } from '../../Link';
import { List, ListItem } from '../../List';
import OfferDateValid from '../../OfferDateValid';
import styles from '../Card.module.css';

export type OfferCardProps = {
	data: DataType;
	heading?: HeadingType;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const OfferCard = forwardRef<HTMLElement, OfferCardProps>(
	function OfferCard(
		{ data, heading = 2, className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: ['card', 'slide', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const hasDetailList =
			!!data.listings?.length ||
			!!data.startDate ||
			!!data.endDate;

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
								{!!data.listings?.length && (
									<ListItem
										className={styles['minor-text']}
									>
										{data.listings
											.map(
												(listing) =>
													listing.title,
											)
											.join(', ')}
									</ListItem>
								)}

								{(!!data.startDate ||
									!!data.endDate) && (
									<ListItem
										className={styles['minor-text']}
									>
										<OfferDateValid
											startDate={
												data.startDate
													? new Date(
															data.startDate,
													  )
													: undefined
											}
											endDate={
												data.endDate
													? new Date(
															data.endDate,
													  )
													: undefined
											}
										/>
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

export default OfferCard;
