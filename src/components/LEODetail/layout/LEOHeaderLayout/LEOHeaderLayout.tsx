import React, { useState } from 'react';
import { faImages } from '@fortawesome/sharp-regular-svg-icons';
import ErrorBoundary from '../../../ErrorBoundary';
import {
	ImageType,
	SVSharedCollectionTypeBase,
	SVComponentWithChildrenAndRef,
} from '../../../../types/shared';
import { getClasses } from '../../../../lib/componentLib';
import LightboxMedia from '../../../LightboxMedia/LightboxMedia';
import LightboxButton from '../../../LightboxButton';
import Image from '../../../Image';
import FavoriteButton from '../../../FavoriteButton';
import ShareButton, { ShareButtonProps } from '../../../ShareButton';
import ExpandButton from '../../../ExpandButton';
import { Text } from '../../../Text';
import styles from './LEOHeaderLayout.module.css';

export type LEOHeaderLayoutProps = Pick<
	SVSharedCollectionTypeBase,
	'id' | 'favoritesKey' | 'title'
> & {
	/**
	 * Sets the image that displays in the header.
	 * If no asset is provided, the main image will be taken
	 * from sliderMedia if possible.
	 */
	asset?: ImageType;
	/**
	 * The aspect ratio of the main image
	 */
	aspectRatio?: number;
	/**
	 * Array of images or videos that will display in a Lightbox.
	 */
	media?: ImageType[];
	/**
	 * Props to pass down to the share button
	 */
	shareButtonProps?: Partial<ShareButtonProps>;
} & SVComponentWithChildrenAndRef &
	React.HtmlHTMLAttributes<HTMLDivElement>;

/**
 * To be used in the LEO Detail component. This is the layout for the header content of a LEO detail page.
 *
 *  The following are some of the CSS variables can be utilized for easy conditional rendering to override default styles:
 * - `--leo-header-min-height-override` overrides the minimum height of the LEO Header.
 * - `--leo-header-content-wrapper-margin-inline-override` overrides the inline padding of the LEO Header content.
 * - `--leo-header-content-wrapper-margin-block-override` overrides the block padding of the LEO Header content.

 * - `--leo-header-title-font-size-override` overrides the title font size.
 * - `--leo-header-title-letter-spacing-override` overrides the title letter spacing.
 * - `--leo-header-title-line-height-override` overrides the title line height.
 * - `--leo-header-title-font-weight-override` overrides the title font weight.
 */

const emptyMedia: ImageType[] = [];

const LEOHeaderLayout = ({
	media = emptyMedia,
	id,
	favoritesKey,
	asset,
	aspectRatio,
	title,
	shareButtonProps,
	style,
	children,
	className = '',
	ref,
	...otherProps
}: LEOHeaderLayoutProps) => {
	const classes = getClasses({
		classes: ['leo-header-layout', ...className.trim().split(' ')],
		cssModules: [styles],
	});
	const [isOpen, setIsOpen] = useState<boolean | boolean[]>(false);
	const mainAsset = asset || media[0];

	return (
		<ErrorBoundary name='LEO Header Layout'>
			<div
				ref={ref}
				className={classes}
				style={
					{
						'--leo-header-asset-aspect-ratio': `${aspectRatio}`,
						...style,
					} as React.CSSProperties
				}
				{...otherProps}
			>
				<div className={styles['header-wrapper']}>
					<div className={styles['cta-wrapper']}>
						{id && favoritesKey && (
							<FavoriteButton
								favoritesData={{
									id,
									type: favoritesKey,
								}}
							/>
						)}
						<ShareButton
							colorVariant='dark'
							popoverArgs={{
								placement: {
									anchor: 'relative',
									position: 'bottom',
									alignment: 'end',
									gap: 5,
								},
								dismiss: 'auto',
							}}
							{...shareButtonProps}
						/>
					</div>
					<div className={styles['content-wrapper']}>
						<Text
							className={styles.title}
							variant='displayXs'
							as='h1'
						>
							{title}
						</Text>
						{children}
					</div>
					<div className={styles['image-wrapper']}>
						<div className={styles.image}>
							{mainAsset && (
								<Image
									defaultSource={
										mainAsset.defaultSource
									}
									id={mainAsset.id}
									altText={mainAsset.altText}
									sources={mainAsset.sources}
									credit={mainAsset.credit}
								/>
							)}
						</div>
						{media.length > 0 && (
							<>
								<LightboxButton
									className={
										styles['lightbox-expand-button']
									}
									isOpen={isOpen}
									setIsOpen={setIsOpen}
									customButton={
										<ExpandButton icon={faImages} />
									}
								>
									{`(${media.length})`}
								</LightboxButton>
								<LightboxMedia
									isOpen={isOpen}
									setIsOpen={setIsOpen}
									media={
										media.length === 1
											? {
													kind: 'image',
													id: media[0].id,
													defaultSource:
														media[0]
															.defaultSource,
													caption:
														media[0].caption,
													credit: media[0].credit,
												}
											: {
													kind: 'slider',
													showDots: false,
													isOpen: true,
													items: media.map(
														({
															id: _id,
															defaultSource,
															caption,
															credit,
														}) => ({
															_id,
															source: defaultSource?.url,
															type: 'image',
															defaultImage:
																defaultSource?.url,
															caption,
															credit,
														}),
													),
												}
									}
								/>
							</>
						)}
					</div>
				</div>
			</div>
		</ErrorBoundary>
	);
};

export default LEOHeaderLayout;
