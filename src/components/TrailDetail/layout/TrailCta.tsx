import React from 'react';
import type { ShareButtonProps } from '../../ShareButton';
import ErrorBoundary from '../../ErrorBoundary';
import { SVComponentWithRef } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import FavoriteButton from '../../FavoriteButton';
import ShareButton from '../../ShareButton';
import styles from '../TrailDetail.module.css';

export type TrailCtaProps = {
	/**
	 * Recid for enabling the favorites button.
	 */
	id?: string;
	/**
	 * props for the share button styling.
	 */
	shareButtonProps?: ShareButtonProps;
} & SVComponentWithRef;

const TrailCta = ({
	id,
	shareButtonProps = {
		colorVariant: 'dark',
		popoverArgs: {
			placement: {
				anchor: 'relative',
				position: 'bottom',
				alignment: 'end',
				gap: 5,
			},
			dismiss: 'auto',
		},
	},
	className = '',
	ref,
	...otherProps
}: TrailCtaProps) => {
	const classes = getClasses({
		classes: ['trail-cta', ...className.trim().split(' ')],
		cssModules: [styles],
	});
	let favoritesData;

	if (id) {
		favoritesData = {
			id,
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
				<ShareButton {...shareButtonProps} />
			</div>
		</ErrorBoundary>
	);
};
export default TrailCta;
