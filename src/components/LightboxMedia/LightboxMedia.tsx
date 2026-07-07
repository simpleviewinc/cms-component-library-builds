import React, { useMemo } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponentWithRef } from '../../types/shared';
import Lightbox from '../Lightbox';
import LightboxSlider, { LightboxSliderProps } from '../LightboxSlider';
import LightboxVideo, { LightboxVideoProps } from '../LightboxVideo';
import LightboxImage, { LightboxImageProps } from './LightboxImage';
import ErrorBoundary from '../ErrorBoundary';
import styles from './LightboxMedia.module.css';

export type LightboxMediaSlider = {
	kind: 'slider';
} & LightboxSliderProps;

export type LightboxMediaVideo = {
	kind: 'video';
} & LightboxVideoProps;

export type LightboxMediaImage = {
	kind: 'image';
} & LightboxImageProps;

export type LightboxMediaContent =
	| LightboxMediaSlider
	| LightboxMediaVideo
	| LightboxMediaImage
	| React.ReactElement;

export type LightboxMediaProps = {
	/**
	 * The media object to display.
	 */
	media: LightboxMediaContent;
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

function resolveMediaContent(media: LightboxMediaContent) {
	if (React.isValidElement(media)) {
		return media;
	}

	switch (media.kind) {
		case 'slider': {
			const { kind, ...sliderProps } = media;
			return <LightboxSlider {...sliderProps} isOpen />;
		}
		case 'video': {
			const { kind, ...videoProps } = media;
			return <LightboxVideo {...videoProps} />;
		}
		case 'image': {
			const { kind, ...imageProps } = media;
			return (
				<div>
					<LightboxImage {...imageProps} />
				</div>
			);
		}
	}
}

/**
 * The primary component for rendering media in lightboxes. This component can render a single video or image, or a slider depending on the data passed. Should be used in conjunction with the Lightbox Button as a trigger.
 */

const LightboxMedia = ({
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

	const resolvedMedia = useMemo(
		() => resolveMediaContent(media),
		[media],
	);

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
					{resolvedMedia}
				</Lightbox>
			</div>
		</ErrorBoundary>
	);
};

export default LightboxMedia;
