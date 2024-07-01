import React, { forwardRef, useState, useEffect } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponent } from '../../types/shared';
import Image, { ImageType } from '../Image';
import FavoriteButton from '../FavoriteButton';
import ListingMediaSlider from './ListingMediaSlider';
import { LinkAsset, WrapLink } from '../Link';
import styles from './ListingMedia.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type ListingMediaProps = {
	/**
	 * Sets the image
	 */
	asset: ImageType[];
	/**
	 * Tuple to set the aspect ratio, `[width, height]`
	 */
	aspectRatio?: [number, number];
	/**
	 * Determines whether to render the Favorites button.
	 */
	hasTripBuilder?: boolean;
	/**
	 * The type and id of the favorited LEO listing.
	 */
	favoritesData?: {
		type: string;
		id: string | number;
	};
	/**
	 * Adds a link to wrap the image.
	 */
	link?: LinkAsset;
	/**
	 * Sets the padding around the favorites button (px).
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
			aspectRatio = [332, 230],
			hasTripBuilder = false,
			link = undefined,
			favBtnPadding = 16,
			favoritesData,
			className = '',
			...otherProps
		},
		ref,
	) {
		const [arrowsVisible, setArrowsVisible] = useState(false);
		const classes = getClasses({
			classes: [
				'listing-img-cont',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		useEffect(() => {
			const handleKeyUp = (e: KeyboardEvent) => {
				const targetButton = e.target as HTMLElement;
				if (
					e.key === 'Tab' &&
					targetButton.hasAttribute('data-btn-direction') &&
					!targetButton.hasAttribute('disabled')
				) {
					setArrowsVisible(true);
				} else if (
					e.key === 'Tab' &&
					e.shiftKey &&
					!targetButton.hasAttribute('data-btn-direction')
				) {
					setArrowsVisible(false);
				} else if (
					(e.key === ' ' || e.key === 'Enter') &&
					targetButton.hasAttribute('data-btn-direction')
				) {
					setArrowsVisible(true);
				} else if (e.key !== 'Shift') {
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
					className={`${classes} ${
						arrowsVisible === true && styles.visible
					}`}
					style={
						{
							'--aspect-ratio': `${aspectRatio[0]} / ${aspectRatio[1]}`,
							'--image-padding': `${favBtnPadding}px`,
						} as React.CSSProperties
					}
					onMouseLeave={handleMouseLeave}
					ref={ref}
					{...otherProps}
				>
					{!!hasTripBuilder && favoritesData && (
						<FavoriteButton
							className={styles['favorites-button']}
							favoritesData={favoritesData}
						/>
					)}
					{asset.length > 1 ? (
						<ListingMediaSlider>
							{asset.map((a) => (
								<div
									key={`${
										a.id || a.defaultSource.imageUrl
									}`}
									data-alt-tag={a.altText}
								>
									<WrapLink
										className={
											styles['image-wraplink']
										}
										link={link}
										aria-hidden
										tabIndex={-1}
									>
										<Image
											id={a.id}
											className={
												styles['listing-image']
											}
											sources={a.sources}
											defaultSource={
												a.defaultSource
											}
											altText={a.altText}
											loading={a.loading}
										/>
									</WrapLink>
								</div>
							))}
						</ListingMediaSlider>
					) : (
						<WrapLink
							className={styles['image-wraplink']}
							link={link}
							aria-hidden
							tabIndex={-1}
						>
							<Image
								id={asset[0].id}
								className={styles['listing-image']}
								sources={asset[0].sources}
								defaultSource={asset[0].defaultSource}
								altText={asset[0].altText}
								loading={asset[0].loading || 'lazy'}
							/>
						</WrapLink>
					)}
				</div>
			</ErrorBoundary>
		);
	},
);

export default ListingMedia;
