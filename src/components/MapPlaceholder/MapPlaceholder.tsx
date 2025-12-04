import React, { forwardRef } from 'react';
import { faLocationDot } from '@fortawesome/pro-solid-svg-icons';
import ErrorBoundary from '../ErrorBoundary';
import { SVComponentWithChildren } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import Button, { ButtonProps } from '../Button';
import Image, { ImageProps } from '../Image';
import styles from './MapPlaceholder.module.css';

export type MapPlaceholderProps = {
	/**
	 * The text to display in the button
	 */
	buttonText?: string;
	/**
	 * The placeholder image to display
	 */
	placeholderImage?: ImageProps;
	/**
	 * Tuple to set the image aspect ratio, `[width, height]`
	 */
	aspectRatio?: [number, number];
} & SVComponentWithChildren &
	ButtonProps;

/**
 * The MapPlaceholder component creates a placeholder for a map.
 *
 * The `children` passed in will be displayed only when the button
 * is clicked.
 *
 * A static image is used as a placeholder until the map is loaded.
 */
const MapPlaceholder = forwardRef<
	HTMLButtonElement,
	MapPlaceholderProps
>(function MapPlaceholder(
	{
		buttonText = 'View Map',
		variant = 'primary',
		size = 'xlarge',
		startIcon = {
			def: faLocationDot,
		},
		placeholderImage,
		aspectRatio = [626, 980],
		children,
		className = '',
		...args
	},
	ref,
) {
	const [isOpen, setIsOpen] = React.useState(false);

	const classes = getClasses({
		classes: ['map-placeholder', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	return (
		<ErrorBoundary name='MapPlaceholder'>
			<div
				className={classes}
				style={
					{
						'--aspect-ratio': `${aspectRatio[0]} / ${aspectRatio[1]}`,
					} as React.CSSProperties
				}
			>
				{isOpen ? (
					children
				) : (
					<>
						{placeholderImage ? (
							<div
								className={
									styles['placeholder-image-wrapper']
								}
							>
								<Image
									dimensions='unset'
									className={
										styles['placeholder-image']
									}
									{...placeholderImage}
								/>
							</div>
						) : null}
						<Button
							ref={ref}
							className={`${styles['map-btn']} focus-visible-ring-brand-white`}
							onClick={() => setIsOpen(true)}
							variant={variant}
							size={size}
							startIcon={startIcon}
							{...args}
						>
							{buttonText}
						</Button>
					</>
				)}
			</div>
		</ErrorBoundary>
	);
});

export default MapPlaceholder;
