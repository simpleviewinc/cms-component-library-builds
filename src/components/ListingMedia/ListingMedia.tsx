import React, { useState, useEffect } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponentWithRef, ImageType } from '../../types/shared';
import Image from '../Image';
import FavoriteButton from '../FavoriteButton';
import ListingMediaSlider from './ListingMediaSlider';
import { LinkAsset, WrapLink } from '../Link';
import ErrorBoundary from '../ErrorBoundary';
import styles from './ListingMedia.module.css';

export type ListingMediaProps = {
	assets: ImageType[];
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
} & SVComponentWithRef;

/**
 * The `ListingMedia` component renders an image with a controlled aspect ratio, as well as a favorites button, if needed. This is primarily used LEO listings.
 */
const ListingMedia = ({
	assets,
	hasTripBuilder = false,
	link = undefined,
	favBtnPadding = 16,
	favoritesData,
	className = '',
	ref,
	...otherProps
}: ListingMediaProps) => {
	const [arrowsVisible, setArrowsVisible] = useState(false);
	const classes = getClasses({
		classes: ['listing-img-cont', ...className.trim().split(' ')],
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
				{assets.length > 1 && (
					<ListingMediaSlider>
						{assets.map((asset) => (
							<div
								key={`${asset.id}`}
								data-alt-tag={asset.altText}
							>
								<WrapLink
									className={styles['image-wraplink']}
									link={link}
									aria-hidden
									tabIndex={-1}
								>
									<Image
										className={
											styles['listing-image']
										}
										{...asset}
									/>
								</WrapLink>
							</div>
						))}
					</ListingMediaSlider>
				)}
				{assets.length === 1 && (
					<WrapLink
						className={styles['image-wraplink']}
						link={link}
						aria-hidden
						tabIndex={-1}
					>
						<Image
							className={styles['listing-image']}
							id={`${assets[0].id}`}
							sources={assets[0].sources}
							defaultSource={assets[0].defaultSource}
							altText={assets[0].altText}
							loading={assets[0].loading || 'lazy'}
						/>
					</WrapLink>
				)}
			</div>
		</ErrorBoundary>
	);
};
export default ListingMedia;
