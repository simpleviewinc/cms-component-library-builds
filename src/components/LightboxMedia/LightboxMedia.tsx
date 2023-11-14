import React, { forwardRef, useMemo } from 'react';
import { getClasses } from '../../lib/componentLib';
import { SVComponent } from '../../types/shared';
import Lightbox from '../Lightbox';
import LightboxSlider, { LightboxSliderProps } from '../LightboxSlider';
import LightboxVideo, { LightboxVideoProps } from '../LightboxVideo';
import Image, { ImageProps } from '../Image';
import { Text } from '../Text';
import Icon from '../Icon';
import styles from './LightboxMedia.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type LightboxImageProps = {
	caption?: string;
	credit?: string;
} & ImageProps;

export type LightboxMediaProps = {
	/**
	 * Sets the media type to display.
	 */
	type: 'slider' | 'video' | 'image';
	/**
	 * The media object to display.
	 */
	media:
		| LightboxSliderProps
		| LightboxVideoProps
		| LightboxImageProps;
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
} & SVComponent &
	React.HTMLAttributes<HTMLDivElement>;

const LightboxMedia = forwardRef<HTMLDivElement, LightboxMediaProps>(
	function LightboxMedia(
		{ type, media, isOpen, setIsOpen, className = '', ...args },
		ref,
	) {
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
					return (
						<LightboxVideo
							{...(media as LightboxVideoProps)}
						/>
					);
				case 'image':
					if ('caption' in media && 'credit' in media) {
						return (
							<div>
								<Image
									{...(media as LightboxImageProps)}
								/>
								<Text variant='lightBoxCaption'>
									{media.caption && media.caption}
								</Text>
								<Text variant='lightBoxCaption'>
									<Icon
										name='camera-retro'
										appearance='regular'
										style={{ marginRight: '5px' }}
									/>
									{media.credit && media.credit}
								</Text>
							</div>
						);
					}
					return <Image {...(media as LightboxImageProps)} />;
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
	},
);
export default LightboxMedia;
