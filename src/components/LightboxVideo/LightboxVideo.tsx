import React, { forwardRef } from 'react';
import Video from '../Video';
import { Text } from '../Text';
import { SVComponent } from '../../types/shared';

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
} & SVComponent;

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
			className = '',
			...props
		},
		ref,
	) {
		return (
			<div
				ref={ref}
				className={className}
				{...props}
			>
				<Video
					source={source}
					playing={isPlaying}
					onPlay={onPlay}
					onPause={onPause}
					reset={reset}
					handleReset={handleReset}
				/>
				<Text variant='lightBoxCaption'>{caption}</Text>
			</div>
		);
	},
);

export default LightboxVideo;
