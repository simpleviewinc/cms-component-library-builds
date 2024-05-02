import React, { forwardRef, useEffect, useState } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponentWithChildren } from '../../types/shared';
import * as DataTypes from '../../types/data-types';
import { WrapLink } from '../Link';
import ListingMedia from '../ListingMedia';
import { Text } from '../Text';
import styles from './LEOSlideLayout.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type LEOSlideLayoutProps = {
	/**
	 * The object representing the data to display. Could be from a slide or a feed.
	 */
	data: DataTypes.DataType;
	/**
	 * Tuple to set the aspect ratio, `[width, height]`
	 */
	imageAspectRatio?: [number, number];
	/**
	 * Component or information displayed to the left of the image when in the large variant.
	 */
	contentLeft?: React.ReactNode;
	/**
	 * Component or information displayed to the right of the children and title content when in the large variant.
	 */
	contentRight?: React.ReactNode;
	/**
	 * A sticker, such as a date or difficulty, that sits above the children in the large variant and shifts it's placement higher when in small variant or when the large variant viewport has a mobile viewport.
	 */
	stickerContent?: React.ReactNode;
	/**
	 * An option to set/override the size of the Slide. Small is column format, large is row format. Large will shift to share the small format when the viewport is mobile. Small will override the Large variant on desktop views.
	 */
	sizeVariant?: 'sm' | 'lg';
	/**
	 * An object with category IDs grouped into macro-categories.
	 */
	listingsCategoryMap: DataTypes.CategoryMap;
} & SVComponentWithChildren &
	React.HTMLAttributes<HTMLDivElement>;

/**
 * The `LEOSlideLayout` component handles the layout of the LEO Slides.
 */
const LEOSlideLayout = forwardRef<HTMLDivElement, LEOSlideLayoutProps>(
	function LEOSlideLayout(
		{
			data,
			imageAspectRatio,
			sizeVariant = 'lg',
			contentLeft,
			contentRight,
			stickerContent,
			className = '',
			children,
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'leo-slide',
				sizeVariant,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});
		const [currentAspectRatio, setCurrentAspectRatio] =
			useState(imageAspectRatio);
		useEffect(() => {
			function handleResize() {
				if (
					window.innerWidth >= 600 &&
					window.innerWidth < 1000
				) {
					setCurrentAspectRatio([1, 1]);
				} else {
					setCurrentAspectRatio(imageAspectRatio);
				}
			}
			window.addEventListener('resize', handleResize);

			return () =>
				window.removeEventListener('resize', handleResize);
		}, [imageAspectRatio]);

		return (
			<ErrorBoundary name='LEO Slide'>
				<div
					className={classes}
					ref={ref}
					{...otherProps}
				>
					<div className={styles['flex-wrapper']}>
						<div className={styles['content-wrapper']}>
							{stickerContent && (
								<span className={styles.sticker}>
									{stickerContent}
								</span>
							)}
							<WrapLink
								className={styles['slide-wraplink']}
								link={data.link}
							>
								<Text
									as='h4'
									className={styles.title}
								>
									{data.title}
								</Text>
							</WrapLink>
							<div className={styles.content}>
								{children}
							</div>
						</div>
						{contentRight && (
							<div className={styles['content-right']}>
								{contentRight}
							</div>
						)}
					</div>
					<div className={styles['image-wrapper']}>
						{contentLeft && (
							<span className={styles['left-content']}>
								{contentLeft}
							</span>
						)}
						<ListingMedia
							className={styles.media}
							asset={
								data.media || [
									{
										defaultSource: {
											imageUrl:
												data.asset.thumbnail,
										},
									},
								]
							}
							link={data.link}
							hasTripBuilder={data.hasTripBuilder}
							aspectRatio={currentAspectRatio}
						/>
					</div>
				</div>
			</ErrorBoundary>
		);
	},
);

export default LEOSlideLayout;
