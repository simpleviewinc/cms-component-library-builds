import React, { forwardRef } from 'react';
import { faClock } from '@fortawesome/pro-regular-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout, {
	LEOSlideLayoutProps,
} from '../layout/LEOSlideLayout';
import { Text } from '../../Text';
import Icon from '../../Icon';
import { ListingType } from '../../../types/LEO/ListingType';
import styles from '../LEOSlide.module.css';

const TourSlide = forwardRef<
	HTMLDivElement,
	Omit<LEOSlideLayoutProps, 'leoType'>
>(function TourSlide(
	{ data, heading, imageAspectRatio, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: [
			'leo-slide-tour',
			'tour',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});
	const listingData = data as ListingType;

	return (
		<LEOSlideLayout
			ref={ref}
			data={listingData}
			leoType='tour'
			imageAspectRatio={imageAspectRatio}
			heading={heading}
			{...otherProps}
			className={classes}
		>
			{!!listingData.region && (
				<Text
					className={styles['meta-text']}
					as='p'
					variant='textSm'
					weight='medium'
				>
					{listingData.region}
				</Text>
			)}
			{listingData.primary_category && (
				<Text
					className={styles['meta-text']}
					as='p'
					variant='textSm'
					weight='medium'
				>
					{listingData.primary_category.subcatname}
				</Text>
			)}
			{!!listingData.custom?.time_range && (
				<div className={styles['meta-wrapper']}>
					<Icon
						def={faClock}
						iconSize='sm'
						widthType='fixed'
					/>
					<Text
						className={styles['meta-text']}
						as='p'
						variant='textSm'
						weight='medium'
					>
						{listingData.custom?.time_range}
					</Text>
				</div>
			)}
		</LEOSlideLayout>
	);
});

export default TourSlide;
