import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import { Text } from '../../Text';
import CardLayoutTemplate, {
	CardLayoutTemplateProps,
} from './CardLayoutTemplate';
import OfferDateValid from '../../OfferDateValid';
import { WrapLink } from '../../Link';
import styles from '../Card.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

export interface OfferCardProps
	extends CardLayoutTemplateProps,
		Pick<
			SVSharedCollectionTypeBase,
			'listing' | 'startDate' | 'endDate'
		> {}

const OfferCard = ({
	listing,
	startDate,
	endDate,
	favoritesKey = 'offer',
	heading = 2,
	className = '',
	ref,
	...otherProps
}: OfferCardProps) => {
	const classes = getClasses({
		classes: ['card-offer', ...className.trim().split(' ')],
		cssModules: [styles],
	});
	const hasDetailList = !!listing || !!startDate || !!endDate;

	return (
		<CardLayoutTemplate
			ref={ref}
			heading={heading}
			favoritesKey={favoritesKey}
			{...otherProps}
			className={classes}
		>
			{hasDetailList && (
				<>
					{!!listing && (
						<WrapLink
							className={styles['listing-title-wrapper']}
							link={
								listing.url
									? { url: listing.url }
									: undefined
							}
						>
							<Text
								className={styles['listing-title']}
								variant='textXs'
								weight='medium'
							>
								{listing.title}
							</Text>
						</WrapLink>
					)}
					{(!!startDate || !!endDate) && (
						<Text
							className={styles['offer-valid-dates']}
							variant='textXs'
							weight='medium'
						>
							<OfferDateValid
								startDate={startDate}
								endDate={endDate}
							/>
						</Text>
					)}
				</>
			)}
		</CardLayoutTemplate>
	);
};
export default OfferCard;
