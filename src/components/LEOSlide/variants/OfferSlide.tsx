import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout, {
	LEOSlideLayoutProps,
} from '../layout/LEOSlideLayout';
import { Text } from '../../Text';
import styles from '../LEOSlide.module.css';
import { OfferType } from '../../../types/LEO/OfferType';

// convert string to date
function convertDate(date: string, locale: string = 'en-US') {
	const dateParts = new Date(date);
	return dateParts.toLocaleDateString(locale, {
		month: 'short',
		day: 'numeric',
		year: 'numeric',
	});
}

const OfferSlide = forwardRef<
	HTMLDivElement,
	Omit<LEOSlideLayoutProps, 'leoType'>
>(function OfferSlide(
	{ data, heading, imageAspectRatio, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: [
			'leo-slide-offer',
			'offer',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	const listingData = data as OfferType;

	return (
		<LEOSlideLayout
			ref={ref}
			data={data}
			leoType='offer'
			imageAspectRatio={imageAspectRatio}
			heading={heading}
			{...otherProps}
			className={classes}
		>
			{!!listingData.categories && (
				<Text
					className={styles['meta-text']}
					as='p'
					variant='textSm'
					weight='medium'
				>
					{listingData.categories[0].categoryname}
				</Text>
			)}
			{!!listingData.redeemstart && !!listingData.redeemend && (
				<div className={styles['meta-wrapper']}>
					<Text
						className={styles['meta-text']}
						as='p'
						variant='textSm'
						weight='medium'
					>
						{`Valid: ${convertDate(
							listingData.redeemstart,
						)} - ${convertDate(listingData.redeemend)}`}
					</Text>
				</div>
			)}
		</LEOSlideLayout>
	);
});

export default OfferSlide;
