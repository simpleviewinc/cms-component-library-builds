import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import LEOSlideLayout, {
	LEOSlideLayoutProps,
} from '../layout/LEOSlideLayout';
import { Text } from '../../Text';
import OfferDateValid from '../../OfferDateValid';
import { WrapLink } from '../../Link';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
import styles from '../LEOSlide.module.css';

type OfferSlideProps = LEOSlideLayoutProps &
	Pick<
		SVSharedCollectionTypeBase,
		'listing' | 'startDate' | 'endDate'
	>;

const OfferSlide = ({
	listing,
	startDate,
	endDate,
	className = '',
	...otherProps
}: OfferSlideProps) => {
	const classes = getClasses({
		classes: [
			'leo-slide-offer',
			'offer',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	const listingText = listing && (
		<Text
			className={styles['meta-text']}
			as='p'
			variant='textSm'
			weight='medium'
		>
			{listing.title}
		</Text>
	);

	return (
		<LEOSlideLayout
			favoritesKey='offer'
			{...otherProps}
			className={classes}
		>
			{listingText &&
				(listing.url ? (
					<WrapLink
						className={styles.location}
						link={{
							url: listing.url,
						}}
					>
						{listingText}
					</WrapLink>
				) : (
					listingText
				))}
			{(startDate || endDate) && (
				<Text
					className={styles['meta-text']}
					as='p'
					variant='textSm'
					weight='medium'
				>
					<OfferDateValid
						startDate={startDate}
						endDate={endDate}
					/>
				</Text>
			)}
		</LEOSlideLayout>
	);
};

export default OfferSlide;
