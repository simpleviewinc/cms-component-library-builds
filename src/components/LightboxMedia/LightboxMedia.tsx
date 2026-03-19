import React, { useMemo } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponentWithRef } from '../../types/shared';
import Lightbox from '../Lightbox';
import LightboxSlider, { LightboxSliderProps } from '../LightboxSlider';
import LightboxVideo, { LightboxVideoProps } from '../LightboxVideo';
import LightboxImage, { LightboxImageProps } from './LightboxImage';
import ErrorBoundary from '../ErrorBoundary';
import styles from './LightboxMedia.module.css';

export type LightboxMediaProps = {
	/**
	 * Sets the media type to display.
	 */
	type: 'slider' | 'video' | 'image' | 'component';
	/**
	 * The media object to display.
	 */
	media:
		| LightboxSliderProps
		| LightboxVideoProps
		| LightboxImageProps
		| React.ReactElement;
	/**
	 * A variable to track if the Lightbox is open.
	 */
	isOpen: boolean | boolean[];
	/**
	 * A function that changes the state of isOpen based on a user event like a click..
	 */
	setIsOpen: React.Dispatch<
		React.SetStateAction<boolean | boolean[]>
	>;
} & SVComponentWithRef;

/**
 * The primary component for rendering media in lightboxes. This component can render a single video or image, or a slider depending on the data passed. Should be used in conjunction with the Lightbox Button as a trigger.
 */

const LightboxMedia = ({
	type,
	media,
	isOpen,
	setIsOpen,
	className = '',
	ref,
	...args
}: LightboxMediaProps) => {
	const classes = getClasses({
		classes: ['lightbox-media', ...className.trim().split(' ')],
		cssModules: [styles],
	});

	const resolveMediaType = useMemo(() => {
		switch (type) {
			case 'slider':
				return (
					<LightboxSlider
						{...(media as LightboxSliderProps)}
						isOpen
					/>
				);
			case 'video':
				if ('source' in media && media.source !== undefined) {
					return (
						<LightboxVideo
							{...(media as LightboxVideoProps)}
						/>
					);
				}
				return (
					<div>
						<LightboxImage
							{...(media as LightboxImageProps)}
						/>
					</div>
				);

			case 'image':
				return (
					<div>
						<LightboxImage
							{...(media as LightboxImageProps)}
						/>
					</div>
				);
			case 'component':
				return media as React.ReactElement;
			default:
				return <div>{/** No type found for item */}</div>;
		}
	}, [type, media]);

	return (
		<ErrorBoundary name='Lightbox Media'>
			<div
				className={classes}
				ref={ref}
				{...args}
			>
				<Lightbox
					isOpen={isOpen}
					setIsOpen={setIsOpen}
				>
					{resolveMediaType}
				</Lightbox>
			</div>
		</ErrorBoundary>
	);
};

export default LightboxMedia;
