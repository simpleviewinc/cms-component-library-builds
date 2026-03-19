import React from 'react';
import { getClasses } from '../../../lib/componentLib';
import CoverLayoutTemplate, {
	CoverLayoutTemplateProps,
} from './CoverLayoutTemplate';
import { Text } from '../../Text';
import OfferDateValid from '../../OfferDateValid';
import styles from '../Cover.module.css';
import { WrapLink } from '../../Link';
import type { SVSharedCollectionTypeBase } from '../../../types/shared';

export interface OfferCoverProps
	extends CoverLayoutTemplateProps,
		Pick<
			SVSharedCollectionTypeBase,
			'listing' | 'startDate' | 'endDate'
		> {}

const OfferCover = ({
	heading = 2,
	className = '',
	favoritesKey = 'offer',
	listing,
	startDate,
	endDate,
	ref,
	...otherProps
}: OfferCoverProps) => {
	const classes = getClasses({
		classes: ['cover-offer', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<CoverLayoutTemplate
			ref={ref}
			heading={heading}
			favoritesKey={favoritesKey}
			{...otherProps}
			className={classes}
		>
			{listing && (
				<WrapLink
					link={
						listing.url ? { url: listing.url } : undefined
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
			{startDate && endDate && (
				<Text
					variant='textXs'
					weight='medium'
				>
					<OfferDateValid
						startDate={startDate}
						endDate={endDate}
					/>
				</Text>
			)}
		</CoverLayoutTemplate>
	);
};
export default OfferCover;
