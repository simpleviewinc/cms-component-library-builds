import React, { forwardRef } from 'react';
import { faAngleRight, faTag } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../../ErrorBoundary';
import {
	SVComponent,
	SVSharedCollectionTypeBase,
} from '../../../types/shared';
import Link from '../../Link';
import Sticker from '../../Sticker';
import { Text } from '../../Text';
import styles from '../variants/LodgingSlide.module.css';

type LEOSlideBookingContentProps = Required<
	Pick<SVSharedCollectionTypeBase, 'booking'>
> &
	Pick<SVSharedCollectionTypeBase, 'rateLabel'> &
	SVComponent;

const LEOSlideBookingContent = forwardRef<
	HTMLDivElement,
	LEOSlideBookingContentProps
>(function LEOSlideBookingContent(
	{
		booking: {
			averagePrice: averagePriceNum,
			numberOfDeals,
			supplier,
		},
		rateLabel,
		...otherProps
	},
	ref,
) {
	const url = supplier?.url;
	// TODO Using toLocaleString here could be problematic for SSR,
	// since the server may have a different locale than the client
	// and that'll throw a hydration error.
	const averagePrice = averagePriceNum?.toLocaleString();
	const averagePriceLen = averagePrice?.length ?? 0;

	const dealsSticker = numberOfDeals && (
		<Sticker
			className={styles['booking-sticker']}
			endIcon={
				url
					? {
							def: faAngleRight,
					  }
					: undefined
			}
			startIcon={{ def: faTag }}
			size='medium'
			title={`${numberOfDeals} Deal${
				numberOfDeals !== 1 ? 's' : ''
			}`}
		/>
	);

	return (
		<ErrorBoundary name='LEOSlideBookingContent'>
			<div
				className={styles['booking-content']}
				ref={ref}
				{...otherProps}
			>
				{dealsSticker &&
					(url ? (
						<Link
							className={styles['booking-sticker-link']}
							to={{ url }}
							variant='link'
						>
							{dealsSticker}
						</Link>
					) : (
						dealsSticker
					))}
				{(averagePrice || url) && (
					<div className={styles['booking-rates-wrapper']}>
						{averagePrice && (
							<div className={styles['booking-rate']}>
								<Text
									className={styles.average}
									variant='textTiny'
									weight='medium'
								>
									{averagePriceLen > 9
										? 'Click to see the average price per\u00A0night' // ensures that night is never orphaned on wrap
										: rateLabel}
								</Text>
								<Text
									className={`${styles.price} ${
										averagePriceLen > 8
											? styles['long-rate']
											: ''
									} ${
										averagePriceLen > 9
											? styles['hide-rate']
											: ''
									}`}
									variant='textXl'
									weight='bold'
								>
									${averagePrice}
								</Text>
							</div>
						)}
						{url && (
							<Link
								className={styles['view-rates-button']}
								to={{ url }}
								size='small'
								variant='primary'
							>
								View Rates
							</Link>
						)}
					</div>
				)}
			</div>
		</ErrorBoundary>
	);
});

export default LEOSlideBookingContent;
