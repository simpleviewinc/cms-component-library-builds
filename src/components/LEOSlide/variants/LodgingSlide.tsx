import React, { forwardRef } from 'react';
import { faAngleRight, faTag } from '@fortawesome/pro-solid-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout, {
	LEOSlideMapLayoutProps,
} from '../layout/LEOSlideLayout';
import LEOSlideMapButton from './LEOSlideMapButton';
import AmenityLabel from '../../AmenityLabel';
import { Text } from '../../Text';
import Rating from '../../Rating';
import { ListingType } from '../../../types/LEO/ListingType';
import Sticker from '../../Sticker';
import Link from '../../Link';
import slideStyles from '../LEOSlide.module.css';
import styles from './LodgingSlide.module.css';

const LodgingSlide = forwardRef<
	HTMLDivElement,
	Omit<LEOSlideMapLayoutProps, 'leoType'>
>(function LodgingSlide(
	{
		data,
		heading,
		imageAspectRatio,
		pageLayoutType,
		onMapButtonClickHandler,
		onMapButtonClickCallback,
		rateLabel,
		numberOfDeals,
		className = '',
		...otherProps
	},
	ref,
) {
	const listingData = data as ListingType;
	const classes = getClasses({
		classes: [
			'leo-slide-lodging',
			'lodging',
			listingData.booking_full ? 'booking' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});
	const numberOfDealsText =
		numberOfDeals !== undefined && numberOfDeals > 99
			? '99+'
			: numberOfDeals;

	const bookDirectInfo = listingData.booking_full ? (
		<div className={styles['booking-content']}>
			{!!listingData.booking_full?.suppliers?.[0]?.redirect_url &&
				!!numberOfDeals &&
				numberOfDeals > 0 && (
					<Link
						className={styles['booking-sticker-link']}
						to={{
							url: listingData.booking_full.suppliers[0]
								.redirect_url,
						}}
						variant='link'
					>
						<Sticker
							className={styles['booking-sticker']}
							endIcon={{ def: faAngleRight }}
							startIcon={{ def: faTag }}
							size='medium'
							title={`${numberOfDealsText} Deal${
								numberOfDeals > 1 ? 's' : ''
							}`}
						/>
					</Link>
				)}
			{(!!listingData.booking_price_avg ||
				!!listingData.booking_full?.suppliers?.[0]
					?.redirect_url) && (
				<div className={styles['booking-rates-wrapper']}>
					{!!listingData.booking_price_avg && (
						<div className={styles['booking-rate']}>
							<Text
								className={styles.average}
								variant='textTiny'
								weight='medium'
							>
								{listingData.booking_price_avg?.toLocaleString()
									?.length > 9
									? 'Click to see the average price per\u00A0night' // ensures that night is never orphaned on wrap
									: rateLabel}
							</Text>
							<Text
								className={`${styles.price} ${
									listingData.booking_price_avg?.toLocaleString()
										?.length > 8
										? styles['long-rate']
										: ''
								} ${
									listingData.booking_price_avg?.toLocaleString()
										?.length > 9
										? styles['hide-rate']
										: ''
								}`}
								variant='textXl'
								weight='bold'
							>
								$
								{listingData.booking_price_avg?.toLocaleString()}
							</Text>
						</div>
					)}
					{!!listingData.booking_full?.suppliers?.[0]
						?.redirect_url && (
						<Link
							className={styles['view-rates-button']}
							to={{
								url: listingData.booking_full
									?.suppliers?.[0].redirect_url,
							}}
							size='small'
							variant='primary'
						>
							View Rates
						</Link>
					)}
				</div>
			)}
		</div>
	) : null;

	return (
		<LEOSlideLayout
			ref={ref}
			className={classes}
			data={listingData}
			leoType='lodging'
			imageAspectRatio={imageAspectRatio}
			heading={heading}
			contentRight={bookDirectInfo}
			{...otherProps}
		>
			{listingData.region && (
				<Text
					className={slideStyles['meta-text']}
					as='p'
					variant='textSm'
					weight='medium'
				>
					{listingData.region}
				</Text>
			)}
			{listingData.primary_category && (
				<Text
					className={slideStyles['meta-text']}
					as='p'
					variant='textSm'
					weight='medium'
				>
					{listingData.primary_category.subcatname}
				</Text>
			)}

			{listingData.tripadvisor &&
				listingData.tripadvisor.rating && (
					<Rating
						className={slideStyles.rating}
						rating={listingData.tripadvisor.rating}
						ratingLink={listingData.tripadvisor.taurl}
						tripAdvisorRatingImageUrl={
							listingData.tripadvisor.ratingimage
						}
					/>
				)}
			{listingData.recid &&
				pageLayoutType === 'map' &&
				onMapButtonClickHandler && (
					<LEOSlideMapButton
						slideId={`${listingData.recid}`}
						onMapButtonClickHandler={
							onMapButtonClickHandler
						}
						onMapButtonClickCallback={
							onMapButtonClickCallback
						}
					/>
				)}
			{listingData.amenities && (
				<div className={styles.amenities}>
					{listingData.amenities.slice(0, 3).map(
						(amenity) =>
							amenity.label && (
								<AmenityLabel
									aria-hidden='false'
									key={amenity.fieldid}
									title={amenity.label}
								/>
							),
					)}
				</div>
			)}
		</LEOSlideLayout>
	);
});

export default LodgingSlide;
