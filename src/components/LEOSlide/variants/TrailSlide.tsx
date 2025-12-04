import React, { forwardRef } from 'react';
import { faPersonHiking } from '@fortawesome/sharp-regular-svg-icons';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout, {
	LEOSlideLayoutProps,
} from '../layout/LEOSlideLayout';
import { Text } from '../../Text';
import DifficultySticker from '../../DifficultySticker';
import Icon from '../../Icon';
import { ListingType } from '../../../types/LEO/ListingType';
import trailStyles from './TrailSlide.module.css';
import styles from '../LEOSlide.module.css';

const TrailSlide = forwardRef<
	HTMLDivElement,
	Omit<LEOSlideLayoutProps, 'leoType'>
>(function TrailSlide(
	{ data, heading, imageAspectRatio, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: [
			'leo-slide-trail',
			'trail',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});
	const listingData = data as ListingType;

	return (
		<LEOSlideLayout
			ref={ref}
			data={listingData}
			leoType='trail'
			imageAspectRatio={imageAspectRatio}
			heading={heading}
			{...otherProps}
			className={classes}
			stickerContent={
				listingData.custom?.difficulty ? (
					<DifficultySticker
						level={listingData.custom?.difficulty}
					/>
				) : undefined
			}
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
			{!!listingData.primary_category && (
				<Text
					className={`${styles['meta-text']} ${trailStyles['hide-on-mobile']}`}
					as='p'
					variant='textSm'
					weight='medium'
				>
					{listingData.primary_category.subcatname}
				</Text>
			)}
			{!!listingData.custom?.distance && (
				<div className={styles['meta-wrapper']}>
					<Icon
						def={faPersonHiking}
						iconSize='sm'
						widthType='fixed'
					/>
					<Text
						className={styles['meta-text']}
						as='p'
						variant='textSm'
						weight='medium'
					>
						{listingData.custom?.distance}
					</Text>
				</div>
			)}
		</LEOSlideLayout>
	);
});

export default TrailSlide;
