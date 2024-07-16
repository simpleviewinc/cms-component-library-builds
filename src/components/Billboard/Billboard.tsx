import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { HeadingType, SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import { DataType } from '../../types/data-types';
import ClassicBillboard from './variants/ClassicBillboard';
import styles from './Billboard.module.css';

export type BillboardProps = {
	/**
	 * The object representing the data to display. Could be from a slide or a feed.
	 */
	data: DataType;
	/**
	 * Determines the billboard variant type.
	 */
	variant?: 'classic' | 'slim' | 'video' | 'carousel' | 'mosaic';
	/**
	 * Determines the heading tag in the content section.
	 */
	heading?: HeadingType;
	/**
	 * The title to display in the photo credit sticker. The photo credit will not show if no string is passed.
	 */
	photoCredit?: string;
	/**
	 * Option to show or hide the camera icon when using the photo credit. Default value is `false`.
	 */
	hidePhotoCreditIcon?: boolean;
	/**
	 * Option to show or hide the button link. Default value is `false`.
	 */
	hideButtonLink?: boolean;
	/**
	 * Sets the link button's text. Defaults to "Learn More".
	 */
	buttonText?: string;
	/**
	 * Option to show or hide the slide subtitle. Default value is `false`.
	 */
	hideSubtitle?: boolean;
} & SVComponent &
	React.HtmlHTMLAttributes<HTMLElement>;

/**
 * Billboard displays data as a viewport-width image with a text overlay and a button link.
 */
const Billboard = forwardRef<HTMLElement, BillboardProps>(
	function Billboard(
		{ variant = 'classic', className = '', ...otherProps },
		ref,
	) {
		const classes = getClasses({
			classes: [
				'billboard',
				'slide',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		switch (variant) {
			default:
				return (
					<ErrorBoundary name='Billboard'>
						<ClassicBillboard
							ref={ref}
							className={classes}
							{...otherProps}
						/>
					</ErrorBoundary>
				);
		}
	},
);

export default Billboard;
