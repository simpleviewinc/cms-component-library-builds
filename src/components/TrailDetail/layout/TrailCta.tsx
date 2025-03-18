import React, { forwardRef } from 'react';
import type { TrailData } from '../TrailDetail';
import type { ShareButtonProps } from '../../ShareButton';
import ErrorBoundary from '../../ErrorBoundary';
import { SVComponent } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import FavoriteButton from '../../FavoriteButton';
import ShareButton from '../../ShareButton';
import styles from '../TrailDetail.module.css';

export type TrailCtaProps =
  SVComponent &
	ShareButtonProps &
	TrailData &
	React.HtmlHTMLAttributes<HTMLDivElement>;

const TrailCta = forwardRef<HTMLDivElement, TrailCtaProps>(
	function TrailCta(
		{
			data,
			popoverArgs,
			buttonText: shareButtonText,
			buttonIcon: shareButtonIcon,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['trail-cta', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		let favoritesData;

		if (data.id || data._id) {
			favoritesData = {
				id: data.id || data._id,
				type: 'trail',
			};
		}

		return (
			<ErrorBoundary name='Trail CTA'>
				<div
					ref={ref}
					className={classes}
					{...otherProps}
				>
					{favoritesData && (
						<FavoriteButton favoritesData={favoritesData} />
					)}
					<ShareButton
						colorVariant='dark'
						popoverArgs={
							popoverArgs || {
								placement: {
									anchor: 'relative',
									position: 'bottom',
									alignment: 'end',
									gap: 5,
								},
								dismiss: 'auto',
							}
						}
						buttonIcon={shareButtonIcon}
						buttonText={shareButtonText}
					/>
				</div>
			</ErrorBoundary>
		);
	},
);

export default TrailCta;
