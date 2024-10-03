import React, { forwardRef } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import {
	HeadingType,
	SVComponentWithChildren,
} from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import * as DataTypes from '../../../types/data-types';
import { VariantTypes } from '../types';
import { Text } from '../../Text';
import { WrapLink } from '../../Link';
import SlideMedia from '../../SlideMedia';
import PhotoCredit from '../../PhotoCredit';
import styles from './PostcardLayout.module.css';

export type PostcardLayoutProps = {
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
	 * The type of LEO slide being rendered
	 */
	slideType: VariantTypes;
	/**
	 * Determines if the photo credit should be displayed
	 */
	hidePhotoCredit?: boolean;
	/**
	 * Determines if the photo credit icon should be displayed
	 */
	hidePhotoCreditIcon?: boolean;
	/**
	 * Component or information displayed to the left of the image when in the large variant.
	 */
	contentLeft?: React.ReactNode;
	/**
	 * Component or information displayed to displaay on top of the picture.
	 */
	stickerOverlay?: React.ReactNode;
	/**
	 * Subtitle displayed
	 */
	subtitle?: React.ReactNode;
} & SVComponentWithChildren &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * The `PostcardLayout` component handles the layout of the Postcards.
 */
const PostcardLayout = forwardRef<HTMLDivElement, PostcardLayoutProps>(
	function PostcardLayout(
		{
			data,
			heading,
			slideType,
			hidePhotoCredit = false,
			hidePhotoCreditIcon = false,
			contentLeft,
			stickerOverlay: pictureContent,
			subtitle,
			className = '',
			children,
			...args
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'postcard-layout',
				slideType,
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});

		return (
			<ErrorBoundary name='PostcardLayout'>
				<div
					ref={ref}
					className={classes}
					{...args}
				>
					{data.isDTN && (
						<Text
							as='span'
							variant='textMd'
							className={styles.sponsored}
						>
							Sponsored
						</Text>
					)}
					<div className={styles['postcard-inner']}>
						<div className={styles['content-wrapper']}>
							{!!subtitle && <div>{subtitle}</div>}
							{!!data.title && (
								<WrapLink
									link={data.link || undefined}
									className={styles['slide-wraplink']}
								>
									<Text
										className={styles.title}
										as={`h${heading}`}
										variant='textMd'
										weight='semibold'
									>
										{data.title}
									</Text>
								</WrapLink>
							)}
							<div className={styles.content}>
								{children}
							</div>
							{hidePhotoCredit === false &&
								data.credit && (
									<PhotoCredit
										variant='uncontained'
										hideIcon={hidePhotoCreditIcon}
										title={data.credit}
									/>
								)}
						</div>
						<div className={styles['image-wrapper']}>
							{!!pictureContent && (
								<div
									className={
										styles['picture-content']
									}
								>
									{pictureContent}
								</div>
							)}
							{hidePhotoCredit === false &&
								data.credit && (
									<PhotoCredit
										variant='contained'
										hideIcon={hidePhotoCreditIcon}
										title={data.credit}
									/>
								)}
							{!!data.asset && (
								<SlideMedia
									className={styles.media}
									asset={{
										id: data.asset._id,
										defaultSource: {
											imageUrl:
												data.asset.thumbnail,
										},
										videoSource:
											data.asset.type === 'video'
												? data.asset.videourl
												: undefined,
										videoAltText:
											data.asset.type === 'video'
												? data.asset.altText
												: undefined,
									}}
									aspectRatio={[100, 125]}
									favBtnPadding={12}
									favoritesData={
										data.recid
											? {
													type: data.type,
													id: data.recid,
											  }
											: undefined
									}
									aria-label={data.title}
									type={data.asset.type}
									hasTripBuilder={data.hasTripBuilder}
								/>
							)}
						</div>

						{!!contentLeft && (
							<WrapLink
								className={styles['content-left']}
								link={data.link || undefined}
							>
								{contentLeft}
							</WrapLink>
						)}
					</div>
				</div>
			</ErrorBoundary>
		);
	},
);

export default PostcardLayout;
