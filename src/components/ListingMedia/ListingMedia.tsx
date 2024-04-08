import React, { forwardRef, useState, useEffect } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponent } from '../../types/shared';
import Image, { ImageType } from '../Image';
import FavoriteButton from '../FavoriteButton';
import Slider from '../Slider';
import { LinkAsset, WrapLink } from '../Link';
import styles from './ListingMedia.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type ListingMediaProps = {
	/**
	 * Sets the image
	 */
	asset: ImageType | ImageType[];
	/**
	 * Sets the asset type (image or video)
	 */
	type: 'image' | 'video';
	/**
	 * Tuple to set the aspect ratio, `[width, height]`
	 */
	aspectRatio?: [number, number];
	/**
	 * Determines whether to render the Tripbuilder button
	 */
	hasTripBuilder?: boolean;
	/**
	 * Adds a link to wrap the image
	 */
	link?: LinkAsset;
	/**
	 * A label associated with the link for accessibility purposes
	 */
	'aria-label'?: string;
	/**
	 * Sets the padding around the favorites button.
	 */
	favBtnPadding?: number;
} & SVComponent &
	React.HTMLAttributes<HTMLDivElement>;

/**
 * The `ListingMedia` component renders an image with a controlled aspect ratio, as well as a favorites button, if needed. This is primarily used LEO listings.
 */
const ListingMedia = forwardRef<HTMLDivElement, ListingMediaProps>(
	function ListingMedia(
		{
			asset,
			aspectRatio = [3, 2],
			hasTripBuilder = false,
			link = undefined,
			favBtnPadding = 16,
			className = '',
			...otherProps
		},
		ref,
	) {
		const [addedToTrip, setAddedToTrip] = useState(false);
		const [arrowsVisible, setArrowsVisible] = useState(false);
		const classes = getClasses({
			classes: ['listing-img-cont', ...className.trim().split(' ')],
			cssModules: [styles],
		});

		const ariaLabel = otherProps?.['aria-label'];
		const sanitizedArgs = { ...otherProps };
		delete sanitizedArgs['aria-label'];

		if (
			typeof process !== 'undefined' &&
			process.env?.NODE_ENV !== 'production'
		) {
			if (!!link && !ariaLabel) {
				// eslint-disable-next-line no-console
				console.warn(
					'If a link is provided to `ListingMedia`, an `aria-label` should be provided to describe the link.',
				);
			}
		}

		useEffect(()=> {
			const handleKeyUp = (e:KeyboardEvent) => {
				const targetButton = e.target as HTMLElement;
				if (e.key === 'Tab' && targetButton.hasAttribute('data-btn-direction') && !targetButton.hasAttribute('disabled')) {
					setArrowsVisible(true);
				} else if ((e.key === 'Tab' && e.shiftKey) && !targetButton.hasAttribute('data-btn-direction')) {
					setArrowsVisible(false);
				} else if (e.key === ' ' || e.key === 'Enter' && targetButton.hasAttribute('data-btn-direction')) {
						setArrowsVisible(true);
				} else if ((e.key !== 'Shift')) {
					setArrowsVisible(false);
				}
			};
			document.addEventListener('keyup', handleKeyUp);

			return () => {
				document.removeEventListener('keyup', handleKeyUp);
			};
		}, []);

		const handleMouseLeave = () => {
			setArrowsVisible(false);
		};

		return (
			<ErrorBoundary name='Listing Media'>
				<div
					className={`${classes} ${arrowsVisible === true && styles.visible}`}
					style={
						{
							'--aspect-ratio': `${aspectRatio[0]} / ${aspectRatio[1]}`,
							'--image-padding': `${favBtnPadding}px`,
						} as React.CSSProperties
					}
					onMouseLeave={handleMouseLeave}
					ref={ref}
					{...sanitizedArgs}
				>
					{Array.isArray(asset) && asset.length > 1 ? (
						<Slider useCarouselPagination showDots>
							{(asset).map((a) => (
								<div
									key={`${a.id || a.defaultSource.imageUrl}`}
								>
									<Image
										className={styles['listing-image']}
										sources={a.sources}
										defaultSource={a.defaultSource}
										altText={a.altText}
										loading={a.loading}
									/>
								</div>
							))}
						</Slider>
					) : (
						<Image
							className={styles['listing-image']}
							sources={(asset as ImageType).sources || (asset as ImageType[])[0].sources}
							defaultSource={(asset as ImageType).defaultSource || (asset as ImageType[])[0].defaultSource}
							altText={(asset as ImageType).altText || (asset as ImageType[])[0].altText}
							loading={(asset as ImageType).loading || (asset as ImageType[])[0].loading}
						/>
					)}
					<WrapLink
						className={styles['image-wraplink']}
						link={link}
						aria-label={ariaLabel}
					/>
					{!!hasTripBuilder && (
						<FavoriteButton
							className={styles['favorites-button']}
							isFavorite={addedToTrip}
							onClick={() =>
								setAddedToTrip((prev) => !prev)
							}
						/>
					)}
				</div>
			</ErrorBoundary>
		);
	},
);

export default ListingMedia;
