import React, { forwardRef } from 'react';
import { getClasses } from '../../../lib/componentLib';
import {
	SVComponentWithChildren,
	HeadingType,
} from '../../../types/shared';
import { ListingType } from '../../../types/LEO/ListingType';
import { EventType } from '../../../types/LEO/EventType';
import { OfferType } from '../../../types/LEO/OfferType';
import { WrapLink } from '../../Link';
import ListingMedia, { ListingMediaProps } from '../../ListingMedia';
import { Text } from '../../Text';
import ErrorBoundary from '../../ErrorBoundary';
import { POI } from '../../Map/types';
import styles from '../LEOSlide.module.css';

export type LEOSlideLayoutProps = {
	/**
	 * The object representing the data to display. Could be from a slide or a feed.
	 */
	data: ListingType | EventType | OfferType;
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
	/**
	 * The type of LEO slide being rendered
	 */
	leoType: string;
} & SVComponentWithChildren &
	Omit<ListingMediaProps, 'asset' | ' link' | ' favoritesData'> &
	React.HTMLAttributes<HTMLDivElement>;

export type LEOSlideMapLayoutProps = {
	pageLayoutType?: 'map' | 'default';
	onMapButtonClickHandler?: React.Dispatch<
		React.SetStateAction<POI['recid']>
	>;
	onMapButtonClickCallback?: () => void;
	rateLabel?: string;
	numberOfDeals?: number;
} & LEOSlideLayoutProps;

/**
 * The `LEOSlideLayout` component handles the layout of the LEO Slides.
 */
const LEOSlideLayout = forwardRef<HTMLDivElement, LEOSlideLayoutProps>(
	function LEOSlideLayout(
		{
			data,
			assetFormat,
			contentLeft,
			contentRight,
			stickerContent,
			leoType,
			hasTripBuilder,
			heading,
			className = '',
			children,
			imageAspectRatio: _imageAspectRatio,
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: ['leo-slide', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		let leoMedia = data.media;
		if (!data.media && (data as OfferType)) {
			leoMedia = [
				{
					mediaurl: (data as OfferType).mediaurl,
					mediatype: (data as OfferType).mediatype,
					mediaid: (data as OfferType).mediaid,
				},
			];
		}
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
								link={
									data.url
										? { url: data.url }
										: undefined
								}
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
						{leoMedia && (
							<ListingMedia
								className={styles.media}
								asset={leoMedia}
								assetFormat={assetFormat}
								favBtnPadding={16}
								favoritesData={
									data.recid
										? {
												type: leoType,
												id: data.recid,
										  }
										: undefined
								}
								link={
									data.url
										? { url: data.url }
										: undefined
								}
								hasTripBuilder={hasTripBuilder}
							/>
						)}
					</div>
				</div>
			</ErrorBoundary>
		);
	},
);

export default LEOSlideLayout;
