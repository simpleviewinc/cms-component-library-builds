import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import SlideMedia, { AssetType } from '../../SlideMedia';
import { WrapLink, LinkAsset } from '../../Link';
import { List, ListItem } from '../../List';
import OfferDateValid from '../../OfferDateValid';
import styles from '../Card.module.css';

export type OfferCardProps = {
	data: {
		asset: AssetType;
		title: string;
		link?: LinkAsset;
		location?: string;
		startDate?: Date;
		endDate?: Date;
		sponsored?: boolean;
		hasTripBuilder?: boolean;
	};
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
		const hasDetailList = [
			!!data.location?.trim().length,
			!!data.startDate || !!data.endDate,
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
								{!!data.location?.trim().length && (
									<ListItem
										className={styles['minor-text']}
									>
										{data.location}
									</ListItem>
								)}

								{(!!data.startDate ||
									!!data.endDate) && (
									<ListItem
										className={styles['minor-text']}
									>
										<OfferDateValid
											startDate={data.startDate}
											endDate={data.endDate}
										/>
									</ListItem>
								)}
							</List>
						)}
					</div>

					<SlideMedia
						asset={data.asset}
						link={data.link}
						hasTripBuilder={data.hasTripBuilder}
					/>
				</div>
			</article>
		);
	},
);

export default OfferCard;
