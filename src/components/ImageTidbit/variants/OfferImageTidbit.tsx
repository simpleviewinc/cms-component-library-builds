import React, { forwardRef } from 'react';
import ImageTidbitLayoutTemplate, {
	ImageTidbitLayoutTemplateProps,
} from './ImageTidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import OfferDateValid from '../../OfferDateValid/OfferDateValid';
import { WrapLink } from '../../Link';
import { Text } from '../../Text';
import styles from '../ImageTidbit.module.css';

const OfferImageTidbit = forwardRef<
	HTMLElement,
	ImageTidbitLayoutTemplateProps
>(function OfferImageTidbit(
	{ data, heading = 2, className = '', ...otherProps },
	ref,
) {
	const classes = getClasses({
		classes: ['offer', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<ImageTidbitLayoutTemplate
			className={classes}
			data={data}
			heading={heading}
			ref={ref}
			{...otherProps}
		>
			{data.listings?.[0].title && (
				<WrapLink
					className={`${styles['meta-text']} ${styles['listing-venue']}`}
					link={
						data.listings?.[0].url
							? {
									url: data.listings[0].url,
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
						{data.listings[0].title}
					</Text>
				</WrapLink>
			)}
			{(data.startDate || !!data.endDate) && (
				<div
					className={`${styles['meta-text']} ${styles['valid-dates']}`}
				>
					<OfferDateValid
						startDate={
							data.startDate ? data.startDate : undefined
						}
						endDate={
							data.endDate ? data.endDate : undefined
						}
					/>
				</div>
			)}
		</ImageTidbitLayoutTemplate>
	);
});

export default OfferImageTidbit;
