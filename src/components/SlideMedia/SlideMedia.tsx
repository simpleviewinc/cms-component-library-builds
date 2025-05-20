import React, { forwardRef, useState, useId } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponent } from '../../types/shared';
import Image, { ImageType } from '../Image';
import PlayButton from '../PlayButton';
import FavoriteButton from '../FavoriteButton';
import LightboxMedia from '../LightboxMedia';
import LightboxButton from '../LightboxButton';
import { LinkAsset, WrapLink } from '../Link';
import styles from './SlideMedia.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type SlideMediaProps = {
	/**
	 * Sets the slide image
	 */
	asset: ImageType & {
		videoSource?: string;
		videoAltText?: string;
	};
	/**
	 * Sets the asset type (image or video)
	 */
	type: 'image' | 'video' | 'upload';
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
	 * Sets the size of the play button for videos
	 */
	playButtonSize?: 'medium' | 'large';
	/**
	 * Sets the padding around the favorites button.
	 */
	favBtnPadding?: number;
	/**
	 * The type and id of the favorited slide.
	 */
	favoritesData?: {
		type: string;
		id: number;
	};
} & SVComponent &
	React.HTMLAttributes<HTMLDivElement>;

/**
 * The `SlideMedia` component renders an image with a controlled aspect ratio, as well as a video play button and tripbuilder button, if needed. This is primarily used for variants of the `Card` component.
 */
const SlideMedia = forwardRef<HTMLDivElement, SlideMediaProps>(
	function SlideMedia(
		{
			asset,
			type,
			aspectRatio = [3, 2],
			hasTripBuilder = false,
			link = undefined,
			playButtonSize = 'large',
			favBtnPadding = 16,
			favoritesData,
			className = '',
			...otherProps
		},
		ref,
	) {
		const id = useId();
		const actualID = `slide-media-${id}`;
		const classes = getClasses({
			classes: ['img-cont', ...className.trim().split(' ')],
			cssModules: [styles],
		});
		const [lightBoxOpen, setLightBoxOpen] = useState<
			boolean | boolean[]
		>(false);
		const sourcesWithDimensions = (() => {
			const filteredSources = asset.sources?.filter(
				(src) =>
					src.minScreenWidth !== undefined &&
					src.width !== undefined &&
					src.height !== undefined,
			);
			const returnArray: ImageType['sources'] = [];

			if (!filteredSources?.length) return returnArray;

			filteredSources.forEach((fs) => {
				if (
					!returnArray.some(
						(ra) => ra.minScreenWidth === fs.minScreenWidth,
					)
				)
					returnArray.push(fs);
			});

			return returnArray;
		})().sort((a, b) => {
			const screenWidthA = a.minScreenWidth
				? parseInt(a.minScreenWidth, 10)
				: 0;
			const screenWidthB = b.minScreenWidth
				? parseInt(b.minScreenWidth, 10)
				: 0;

			if (screenWidthA < screenWidthB) return -1;
			if (screenWidthA > screenWidthB) return 1;
			return 0;
		});
		const aspectRatioStyles = (() => {
			const selector = `:where(.${
				styles['img-cont']
			}#${actualID.replaceAll(':', '\\:')})`;
			let string = `${selector} { --aspect-ratio: ${aspectRatio[0]} / ${aspectRatio[1]} }`;

			if (sourcesWithDimensions.length) {
				string += sourcesWithDimensions
					.map(
						(src) =>
							`@media (min-width: ${src.minScreenWidth}) { ${selector} { --aspect-ratio: ${src.width} / ${src.height}; } }`,
					)
					.join('');
			}

			return string;
		})();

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
					'If a link is provided to `SlideMedia`, an `aria-label` should be provided to describe the link.',
				);
			}
		}

		return (
			<ErrorBoundary name='Slide Media'>
				<style>{aspectRatioStyles}</style>
				<div
					className={classes}
					style={
						{
							'--image-padding': `${favBtnPadding}px`,
							...otherProps.style,
						} as React.CSSProperties
					}
					ref={ref}
					id={actualID}
					{...sanitizedArgs}
				>
					<WrapLink
						className={styles['image-wrapper']}
						link={link}
						aria-label={ariaLabel || asset.altText}
					>
						<Image
							id={asset.id}
							className={styles['slide-image']}
							sources={asset.sources}
							defaultSource={asset.defaultSource}
							altText={asset.altText}
							loading={asset.loading}
						/>
					</WrapLink>

					{type === 'video' && asset.videoSource ? (
						<>
							<LightboxButton
								isOpen={lightBoxOpen}
								setIsOpen={setLightBoxOpen}
								aria-label='Play Video'
								className={styles['play-button']}
							>
								<PlayButton
									size={playButtonSize}
									isButton={false}
								/>
							</LightboxButton>
							<LightboxMedia
								media={{
									source: asset.videoSource,
									caption: asset.videoAltText,
									isOpen: lightBoxOpen,
								}}
								type='video'
								isOpen={lightBoxOpen}
								setIsOpen={setLightBoxOpen}
								aria-hidden={!lightBoxOpen}
							/>
						</>
					) : undefined}

					{!!hasTripBuilder && favoritesData && (
						<FavoriteButton
							className={styles['tb-button']}
							favoritesData={favoritesData}
						/>
					)}
				</div>
			</ErrorBoundary>
		);
	},
);

export default SlideMedia;
