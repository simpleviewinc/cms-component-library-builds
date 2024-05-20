import React, { forwardRef, useEffect, useState } from 'react';
import { getClasses } from '../../../lib/componentLib';
import {
	SVComponentWithChildren,
	HeadingType,
} from '../../../types/shared';
import * as DataTypes from '../../../types/data-types';
import { WrapLink } from '../../Link';
import ListingMedia from '../../ListingMedia';
import { Text } from '../../Text';
import styles from './LEOSlideLayout.module.css';
import ErrorBoundary from '../../ErrorBoundary';

export type LEOSlideLayoutProps = {
	/**
	 * The object representing the data to display. Could be from a slide or a feed.
	 */
	data: DataTypes.DataType;
	/**
	 * Determines the heading tag in the Slide's title.
	 */
	heading: HeadingType;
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
} & SVComponentWithChildren &
	React.HTMLAttributes<HTMLDivElement>;

export type LEOSlideMapLayoutProps = {
	pageLayoutType?: 'map' | 'default';
	onMapButtonClickHandler?: React.Dispatch<
		React.SetStateAction<string>
	>;
} & LEOSlideLayoutProps;

/**
 * The `LEOSlideLayout` component handles the layout of the LEO Slides.
 */
const LEOSlideLayout = forwardRef<HTMLDivElement, LEOSlideLayoutProps>(
	function LEOSlideLayout(
		{
			data,
			imageAspectRatio = [332, 230],
			contentLeft,
			contentRight,
			stickerContent,
			heading,
			className = '',
			children,
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['leo-slide', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const [currentAspectRatio, setCurrentAspectRatio] =
			useState(imageAspectRatio);
		const [isFirstLoad, setIsFirstLoad] = useState(true);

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
			function handleInitialLoad() {
				if (isFirstLoad) {
					handleResize();
					setIsFirstLoad(false);
				}
			}
			handleInitialLoad();

			window.addEventListener('resize', handleResize);
			return () =>
				window.removeEventListener('resize', handleResize);
		}, [imageAspectRatio, isFirstLoad]);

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
									as={`h${heading}`}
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
							favBtnPadding={16}
							favoritesData={
								data.recid
									? {
											type: data.type,
											id: data.recid,
									  }
									: undefined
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
