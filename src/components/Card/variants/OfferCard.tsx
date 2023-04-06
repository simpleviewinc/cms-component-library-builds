import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import { DataType } from '../../../types/data-types';
import { SVComponent, HeadingType } from '../../../types/shared';
import { Text } from '../../Text';
import SlideMedia from '../../SlideMedia';
import { WrapLink } from '../../Link';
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
			classes: ['card-offer', ...className.trim().split(' ')],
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
						variant='slideSponsored'
						className={styles.sponsored}
					>
						Sponsored
					</Text>
				)}

				<div className={styles['card-inner']}>
					<div className={styles.details}>
						<Text
							className={styles['card-title']}
							as={`h${heading}`}
							variant='slideTitle'
						>
							<WrapLink
								link={data.link}
								className={styles['card-link']}
							>
								{data.title}
							</WrapLink>
						</Text>

						{hasDetailList && (
							<>
								{!!data.listings?.length && (
									<Text variant='slideMeta'>
										{data.listings[0].title}
									</Text>
								)}

								{(!!data.startDate ||
									!!data.endDate) && (
									<Text variant='slideMeta'>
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
						hasTripBuilder={data.hasTripBuilder}
					/>
				</div>
			</article>
		);
	},
);

export default OfferCard;
