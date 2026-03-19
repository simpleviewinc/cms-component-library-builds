import React from 'react';
import TidbitLayoutTemplate, {
	TidbitLayoutTemplateProps,
} from './TidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import OfferDateValid from '../../OfferDateValid/OfferDateValid';
import { WrapLink } from '../../Link';
import styles from '../Tidbit.module.css';
import { SVSharedCollectionTypeBase } from '../../../types/shared';

export interface OfferTidbitProps
	extends TidbitLayoutTemplateProps,
		Pick<
			SVSharedCollectionTypeBase,
			'listing' | 'startDate' | 'endDate'
		> {}

const OfferTidbit = ({
	heading = 2,
	className = '',
	listing,
	startDate,
	endDate,
	ref,
	...otherProps
}: OfferTidbitProps) => {
	const classes = getClasses({
		classes: ['offer', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<TidbitLayoutTemplate
			className={classes}
			heading={heading}
			metaTextTitle={
				listing &&
				(listing.url ? (
					<WrapLink
						link={{ url: listing.url }}
						className={styles.listing}
					>
						{listing.title}
					</WrapLink>
				) : (
					listing.title
				))
			}
			metaTextBody={
				(startDate || endDate) && (
					<OfferDateValid
						startDate={startDate}
						endDate={endDate}
					/>
				)
			}
			ref={ref}
			{...otherProps}
		/>
	);
};

export default OfferTidbit;
