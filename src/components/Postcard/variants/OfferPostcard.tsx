import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import PostcardLayout, {
	PostcardLayoutProps,
} from '../layout/PostcardLayout';
import { Text } from '../../Text';
import { WrapLink } from '../../Link';
import OfferDateValid from '../../OfferDateValid';
import { SVSharedCollectionTypeBase } from '../../../types/shared';
import styles from './OfferPostcard.module.css';

export interface OfferPostcardProps
	extends PostcardLayoutProps,
		Pick<
			SVSharedCollectionTypeBase,
			'listing' | 'startDate' | 'endDate'
		> {}

const OfferPostcard = ({
	heading = 2,
	className = '',
	favoritesKey = 'offer',
	listing,
	startDate,
	endDate,
	ref,
	...otherProps
}: OfferPostcardProps) => {
	const classes = getClasses({
		classes: [
			'offer',
			'postcard-offer',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});

	return (
		<PostcardLayout
			ref={ref}
			className={classes}
			heading={heading}
			favoritesKey={favoritesKey}
			{...otherProps}
		>
			<div className={styles['text-content']}>
				{listing && (
					<WrapLink
						className={styles['listing-wrapper']}
						link={
							listing.url
								? { url: listing.url }
								: undefined
						}
					>
						<Text
							className={styles.listing}
							variant='textSm'
							weight='medium'
						>
							{listing.title}
						</Text>
					</WrapLink>
				)}
				{(startDate || endDate) && (
					<Text
						className={styles['valid-dates']}
						variant='textSm'
						weight='medium'
					>
						<OfferDateValid
							startDate={startDate}
							endDate={endDate}
						/>
					</Text>
				)}
			</div>
		</PostcardLayout>
	);
};

export default OfferPostcard;
