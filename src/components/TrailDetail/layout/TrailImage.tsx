import React, { useState, useEffect, forwardRef } from 'react';
import ErrorBoundary from '../../ErrorBoundary';
import { SVComponent } from '../../../types/shared';
import { getClasses } from '../../../lib/componentLib';
import type { ImageType } from '../../Image';
import type { LightboxSliderProps } from '../../LightboxSlider';
import type { TrailData } from '../TrailDetail';
import LightboxMedia, {
	LightboxMediaProps,
} from '../../LightboxMedia/LightboxMedia';
import { GenerateSourcesProps, useCloudinaryAsset } from '../../../hooks';
import Image from '../../Image';
import LightboxButton from '../../LightboxButton';
import ExpandButton, { ExpandButtonProps } from '../../ExpandButton';
import styles from '../TrailDetail.module.css';

export type TrailImageProps = {
	/**
	 * Array of images or videos that will display in a Lightbox.
	 */
	sliderMedia?: LightboxMediaProps['media'];
	/**
	 * Sets the format of the primary asset.
	 */
	assetFormat?: {
		loading?: 'lazy' | 'eager';
		dimensions?: 'auto' | 'unset';
  } & Omit<GenerateSourcesProps, 'asset'>,
  /**
   * Text overrride for the image's expand button.
   */
  imageExpandButtonText?: string;
  /**
   * Icon overrride for the image's expand button.
   */
  imageExpandButtonIcon?: ExpandButtonProps['icon'];

} & SVComponent &
	TrailData &
	React.HtmlHTMLAttributes<HTMLDivElement>;

const TrailImage = forwardRef<HTMLDivElement, TrailImageProps>(
  function TrailImage({ data, sliderMedia, assetFormat, imageExpandButtonText, imageExpandButtonIcon, className = '', ...otherProps }, ref) {
    const classes = getClasses({
      classes: ['trail-image', ...className.trim().split(' ')],
      cssModules: [styles],
    });

    const [isOpen, setIsOpen] = useState<boolean | boolean[]>(
      false,
    );
    const [mainAsset, setMainAsset] = useState<ImageType>();
    const [slideCount, setSlideCount] = useState<number | null>(
      null,
    );

    useEffect(() => {
      if ((sliderMedia as LightboxSliderProps)?.items.length) {
        setSlideCount(
          (sliderMedia as LightboxSliderProps).items.length,
        );
        if (!data.asset) {
          const sliderFirstAsset = (
            sliderMedia as LightboxSliderProps
          )?.items.find((item) => item.type === 'image');
          if (sliderFirstAsset) {
            const defaultAsset = {
              id: sliderFirstAsset._id,
              defaultSource: {
                imageUrl:
                  sliderFirstAsset.defaultImage ||
                  sliderFirstAsset.source,
              },
              caption: sliderFirstAsset.caption,
              credit: sliderFirstAsset.credit,
            };
            setMainAsset(defaultAsset);
          }
        }
      }
    }, [data, sliderMedia]);

    const { generateSources } = useCloudinaryAsset();
    useEffect(() => {
      if (data.asset) {
        const assetSrc = data.asset.resource_raw.url;
        const fallbackAssetFormat = assetFormat || {
          defaultSize: {
            width: 600,
            aspect: 600 / 260,
          },
          sizes: [
            {
              minScreenWidth: '600px',
              width: 600,
              aspect: 600 / 337,
            },
          ],
          defaultFormat: 'jpg',
          formats: ['avif', 'webp', 'jpg'],
          gravity: { x: 1100, y: 600 },
        };
        const { defaultSource, sources } = generateSources({
          asset: assetSrc || '',
          ...fallbackAssetFormat,
        });

        const formattedAssets = {
          sources,
          defaultSource,
          altText: data.asset.title,
          loading: assetFormat?.loading
            ? assetFormat.loading
            : 'eager',
          dimensions: assetFormat?.dimensions
            ? assetFormat.dimensions
            : 'auto',
          id: `${
            data.asset.id || data.asset.resource_raw.url || new Date()
          }`,
        };

        setMainAsset(formattedAssets);
      }
    }, [assetFormat, data, generateSources]);

    return (
		<ErrorBoundary name='Trail Image'>
			<div
				ref={ref}
				className={classes}
				{...otherProps}
			>
				<div className={styles.image}>
					{mainAsset && (
						<Image
							defaultSource={mainAsset.defaultSource}
							id={mainAsset.id}
							altText={mainAsset.altText}
							sources={mainAsset.sources}
							credit={mainAsset.credit}
						/>
					)}
				</div>
				{sliderMedia && slideCount && (
					<>
						<LightboxButton
							className={styles['lightbox-expand-button']}
							isOpen={isOpen}
							setIsOpen={setIsOpen}
							customButton={
								<ExpandButton
									icon={
										imageExpandButtonIcon || {
											name: 'images',
											appearance: 'sharp-regular',
										}
									}
								/>
							}
						>
							{imageExpandButtonText || `(${slideCount})`}
						</LightboxButton>
						<LightboxMedia
							isOpen={isOpen}
							setIsOpen={setIsOpen}
							type={slideCount === 1 ? 'image' : 'slider'}
							media={sliderMedia}
						/>
					</>
				)}
			</div>
		</ErrorBoundary>
	);
  },
);

export default TrailImage;
