import React, { forwardRef } from 'react';

import { IconName } from '@fortawesome/fontawesome-svg-core';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Sticker from '../Sticker';
import { IconPrefixes } from '../Icon';

import styles from './PhotoCredit.module.css';

export type PhotoCreditProps = {
	/**
	 * The photo credit text.
	 */
	title?: string;
	/**
	 * Sets the name of the icon as it appears in the Font Awesome library (https://fontawesome.com/icons/)
	 */
	icon?: IconName;
	/**
	 * Hides the icon from view.
	 */
	hideIcon?: boolean;
	/**
	 * Sets the weight or appearance of the icon
	 */
	appearance?: keyof typeof IconPrefixes;
	/**
	 * The style variant of the photo credit, defaults to `contained`.
	 */
	variant?: 'contained' | 'uncontained';
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The photo credit component displays the text of the photo credit.
 */
const PhotoCredit = forwardRef<HTMLDivElement, PhotoCreditProps>(
	function PhotoCredit(
		{
			title,
			variant = 'contained',
			icon = 'camera',
			hideIcon = false,
			appearance = 'regular',
			className = '',
			...args
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'photo-credit',
				variant,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='PhotoCredit'>
				<p className='sr-only'>Photo Credit: {title}</p>
				<div
					ref={ref}
					className={classes}
					aria-hidden='true'
					{...args}
				>
					<Sticker
						className={styles['photo-credit-sticker']}
						title={title}
						size='small'
						colorVariant='gray'
						startIcon={
							hideIcon
								? undefined
								: {
										name: icon,
										size: 'xs',
										appearance,
								  }
						}
					/>
				</div>
			</ErrorBoundary>
		);
	},
);

export default PhotoCredit;
