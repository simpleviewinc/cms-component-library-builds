import React from 'react';
import ImageTidbitLayoutTemplate, {
	ImageTidbitLayoutTemplateProps,
} from './ImageTidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import OfferDateValid from '../../OfferDateValid/OfferDateValid';
import { WrapLink } from '../../Link';
import { Text } from '../../Text';
import styles from '../ImageTidbit.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

export interface OfferImageTidbitProps
	extends ImageTidbitLayoutTemplateProps,
		Pick<
			SVSharedCollectionTypeBase,
			'listing' | 'startDate' | 'endDate'
		> {}

const OfferImageTidbit = ({
	heading = 2,
	className = '',
	favoritesKey = 'offer',
	listing,
	startDate,
	endDate,
	ref,
	...otherProps
}: OfferImageTidbitProps) => {
	const classes = getClasses({
		classes: ['offer', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<ImageTidbitLayoutTemplate
			className={classes}
			heading={heading}
			ref={ref}
			favoritesKey={favoritesKey}
			{...otherProps}
		>
			{listing && (
				<WrapLink
					className={`${styles['meta-text']} ${styles['listing-venue']}`}
					link={
						listing.url
							? {
									url: listing.url,
									target: '_blank',
							  }
							: undefined
					}
				>
					<Text
						className={`${styles['meta-text']} ${styles.venue}`}
						variant='textSm'
						weight='medium'
					>
						{listing.title}
					</Text>
				</WrapLink>
			)}
			{(startDate || endDate) && (
				<div
					className={`${styles['meta-text']} ${styles['valid-dates']}`}
				>
					<OfferDateValid
						startDate={startDate}
						endDate={endDate}
					/>
				</div>
			)}
		</ImageTidbitLayoutTemplate>
	);
};

export default OfferImageTidbit;
