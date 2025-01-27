import React, { forwardRef } from 'react';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Image, { ImageProps } from '../Image';
import PhotoCredit, { PhotoCreditProps } from '../PhotoCredit';
import { Text } from '../Text';
import styles from './LightboxImage.module.css';

export type LightboxImageProps = {
	/**
	 * Sets the caption below the image.
	 */
	caption?: string;
	/**
	 * Sets the photo credit.
	 */
	credit?: string;
} & ImageProps &
	PhotoCreditProps &
	SVComponent &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The image component used in the lightbox suite and is used in the Lightbox Media component.
 */

const LightboxImage = forwardRef<HTMLDivElement, LightboxImageProps>(
	function LightboxImage(
		{ credit, caption, className = '', ...args },
		ref,
	) {
		const classes = getClasses({
			classes: ['lightbox-image', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='LightboxImage'>
				<div
					ref={ref}
					className={classes}
				>
					<div className={styles['lightbox-img-cont']}>
						<div className={styles['lightbox-image']}>
							<Image {...args} />
						</div>
						{credit && (
							<div
								className={
									styles['lightbox-photo-credit']
								}
							>
								<PhotoCredit title={credit} />
							</div>
						)}
					</div>
					{caption && (
						<Text
							className={styles.caption}
							variant='textXs'
							weight='regular'
						>
							{caption}
						</Text>
					)}
				</div>
			</ErrorBoundary>
		);
	},
);

export default LightboxImage;
