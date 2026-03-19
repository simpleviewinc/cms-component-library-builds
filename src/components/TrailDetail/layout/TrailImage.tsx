import React, { useState } from 'react';
import { faImages } from '@fortawesome/sharp-regular-svg-icons';
import ErrorBoundary from '../../ErrorBoundary';
import { getClasses } from '../../../lib/componentLib';
import type {
	ImageType,
	SVComponentWithRef,
} from '../../../types/shared';
import LightboxMedia, {
	LightboxMediaProps,
} from '../../LightboxMedia/LightboxMedia';
import { GenerateSourcesProps } from '../../../hooks';
import Image from '../../Image';
import LightboxButton from '../../LightboxButton';
import ExpandButton, { ExpandButtonProps } from '../../ExpandButton';
import styles from '../TrailDetail.module.css';

export type TrailImageProps = {
	asset?: ImageType;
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
	} & Omit<GenerateSourcesProps, 'asset'>;
	/**
	 * Text overrride for the image's expand button.
	 */
	imageExpandButtonText?: string;
	/**
	 * Icon overrride for the image's expand button.
	 */
	imageExpandButtonIcon?: ExpandButtonProps['icon'];
} & SVComponentWithRef;

const TrailImage = ({
	sliderMedia,
	asset,
	imageExpandButtonText,
	imageExpandButtonIcon,
	className = '',
	ref,
	...otherProps
}: TrailImageProps) => {
	const classes = getClasses({
		classes: ['trail-image', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	const [isOpen, setIsOpen] = useState<boolean | boolean[]>(false);
	const slideCount =
		sliderMedia && 'items' in sliderMedia
			? sliderMedia.items.length
			: 0;

	return (
		<ErrorBoundary name='Trail Image'>
			<div
				ref={ref}
				className={classes}
				{...otherProps}
			>
				<div className={styles.image}>
					{asset && (
						<Image
							defaultSource={asset.defaultSource}
							id={asset.id}
							altText={asset.altText}
							sources={asset.sources}
							credit={asset.credit}
						/>
					)}
				</div>
				{sliderMedia && (
					<>
						<LightboxButton
							className={styles['lightbox-expand-button']}
							isOpen={isOpen}
							setIsOpen={setIsOpen}
							customButton={
								<ExpandButton
									icon={
										imageExpandButtonIcon ||
										faImages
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
			{sliderMedia && (
				<>
					<LightboxButton
						className={styles['lightbox-expand-button']}
						isOpen={isOpen}
						setIsOpen={setIsOpen}
						customButton={
							<ExpandButton
								icon={imageExpandButtonIcon || faImages}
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
		</ErrorBoundary>
	);
};

export default TrailImage;
