import React, { forwardRef } from 'react';

import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './PhotoCredit.module.css';
import Sticker from '../Sticker';

export type PhotoCreditProps = {
	/**
	 * The photo credit text.
	 */
	title?: string;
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
		{ title, variant = 'contained', className = '', ...args },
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
				<div
					ref={ref}
					className={classes}
					{...args}
				>
					<Sticker
						title={title}
						size='small'
						colorVariant='gray'
						startIcon={{
							name: 'camera',
							size: 'xs',
							appearance: 'regular',
						}}
					/>
				</div>
			</ErrorBoundary>
		);
	},
);

export default PhotoCredit;
