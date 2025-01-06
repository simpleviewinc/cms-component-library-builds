import React, { useState, useEffect, forwardRef } from 'react';
import { getClasses } from '../../lib/componentLib';
import Video from '../Video';
import { Text } from '../Text';
import { SVComponent } from '../../types/shared';
import ErrorBoundary from '../ErrorBoundary';
import styles from './LightboxVideo.module.css';

export type LightboxVideoProps = {
	/**
	 * The URL of the video, whether it be an MP4, YouTube URL, or Vimeo URL.
	 */
	source: string;
	/**
	 * A string to display below the image.
	 */
	caption?: string;
	/**
	 * Defaults to `false`. Controls whether the video is playing for use with slides or custom controls.
	 */
	isPlaying?: boolean;
	/**
	 * Calls a function when the video is played.
	 */
	onPlay?: () => void;
	/**
	 * Calls a function when the video is paused.
	 */
	onPause?: () => void;
	/**
	 * Controls if the video should manually restart. Used in slider.
	 */
	reset?: boolean;
	/**
	 * Calls a function to change the value of reset.
	 */
	handleReset?: (bool: boolean) => void;
	/**
	 * The status of the Lightbox popup.
	 */
	isOpen: boolean | boolean[];
} & SVComponent;

/**
 * The Lightbox Video is for displaying videos inside the lightbox suite and is used in the Lightbox Media component.
 */

const LightboxVideo = forwardRef<HTMLDivElement, LightboxVideoProps>(
	function LightboxVideo(
		{
			source,
			caption = '',
			isPlaying = false,
			onPlay,
			onPause,
			reset,
			handleReset,
			isOpen,
			className = '',
			...props
		},
		ref,
	) {

		const classes = getClasses({
			classes: [
				'lightbox-video',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});
		const [isVideoPlaying, setIsVideoPlaying] = useState(isPlaying);
		const [resetVideo, setResetVideo] = useState(reset);
		const [hasBeenPlayed, setHasBeenPlayed] = useState(false);
		const defaultResetState = reset || resetVideo;

		function defaultOnPause() {
			setIsVideoPlaying(false);
		}

		const onPauseFunction = onPause || defaultOnPause;

		function defaultOnPlay() {
			setIsVideoPlaying(true);
		}

		const onPlayFunction = onPlay || defaultOnPlay;

		function defaultReset(bool: boolean) {
			setResetVideo(bool);
		}

		const onResetFunction = handleReset || defaultReset;

		useEffect(() => {
			setResetVideo(false);
		}, []);

		useEffect(() => {
			if (isVideoPlaying) {
				setHasBeenPlayed(true);
			}
			if (!isOpen) {
				setHasBeenPlayed(false);
			}
		}, [isVideoPlaying, isOpen]);

		useEffect(() => {
			if (!isOpen && hasBeenPlayed) {
				onPauseFunction();
				onResetFunction(true);
			}
		}, [isOpen, onResetFunction, onPauseFunction, hasBeenPlayed]);

		return (
			<ErrorBoundary name='Lightbox Video'>
				<div
					ref={ref}
					className={classes}
					{...props}
				>
					<Video
						className={styles.video}
						source={source}
						playing={isVideoPlaying}
						onPlay={onPlayFunction}
						onPause={onPauseFunction}
						reset={defaultResetState}
						handleReset={onResetFunction}
					/>
					<Text
						className={styles.caption}
						variant='textXs'
						weight='regular'
					>
						{caption}
					</Text>
				</div>
			</ErrorBoundary>
		);
	},
);

export default LightboxVideo;
