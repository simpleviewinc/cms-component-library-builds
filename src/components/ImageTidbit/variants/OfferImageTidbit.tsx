import React, { forwardRef } from 'react';
import ImageTidbitLayoutTemplate, {
	ImageTidbitLayoutTemplateProps,
} from './ImageTidbitLayoutTemplate';
import { getClasses } from '../../../lib/componentLib';
import OfferDateValid from '../../OfferDateValid/OfferDateValid';
import { WrapLink } from '../../Link';
import styles from '../ImageTidbit.module.css';

const OfferImageTidbit = forwardRef<HTMLElement, ImageTidbitLayoutTemplateProps>(
	function OfferImageTidbit(
		{
			data,
			heading = 2,
			sizeVariant,
			className = '',
			...otherProps
		},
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
				sizeVariant={sizeVariant}
				ref={ref}
				{...otherProps}
			>
				{data.listings?.[0].title && (
					<WrapLink
						className={`${styles['meta-text']} ${styles['listing-venue']}`}
						link={
							data.listings?.[0].url ? (
								{
									url: data.listings[0].url,
									target: '_blank',
								}
							) : undefined
						}
					>
						<p className={`${styles['meta-text']} ${styles.venue}`}>{data.listings[0].title}</p>
					</WrapLink>
				)}
				{(data.startDate || !!data.endDate) && (
					<div className={`${styles['meta-text']} ${styles['valid-dates']}`}>
						<OfferDateValid
							startDate={
								data.startDate
									? new Date(data.startDate)
									: undefined
							}
							endDate={
								data.endDate ? new Date(data.endDate) : undefined
							}
						/>
					</div>
				)}
			</ImageTidbitLayoutTemplate>
		);
	},
);

export default OfferImageTidbit;
