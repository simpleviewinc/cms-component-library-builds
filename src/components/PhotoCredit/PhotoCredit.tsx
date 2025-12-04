import React, { forwardRef } from 'react';
import { faCamera } from '@fortawesome/pro-regular-svg-icons';

import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Sticker from '../Sticker';

import styles from './PhotoCredit.module.css';
import { IconProps } from '../Icon';

export type PhotoCreditProps = {
	/**
	 * The photo credit text.
	 */
	title?: string;
	/**
	 * Sets the name of the icon as it appears in the Font Awesome library (https://fontawesome.com/icons/)
	 */
	icon?: IconProps["def"];
	/**
	 * Hides the icon from view.
	 */
	hideIcon?: boolean;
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
			icon = faCamera,
			hideIcon = false,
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
										def: icon,
										size: 'xs',
								  }
						}
					/>
				</div>
			</ErrorBoundary>
		);
	},
);

export default PhotoCredit;
