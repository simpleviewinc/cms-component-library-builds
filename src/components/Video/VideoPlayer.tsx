import React, { forwardRef, useState, useEffect, useRef } from 'react';
import { faPlay } from '@fortawesome/pro-solid-svg-icons';
import ReactPlayer from 'react-player/lazy';
import IconButton from '../IconButton';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './Video.module.css';
import ErrorBoundary from '../ErrorBoundary';

export type VideoProps = {
	/**
	 * The URL of the video, whether it be an MP4, YouTube URL, or Vimeo URL.
	 */
	source: string;
	/**
	 * Defaults to `true`. Determines whether the video controls should be shown.
	 */
	controls?: boolean;
	/**
	 * Defaults to `true`. Controls whether the video should be muted when it first starts playing. This must be set at the time of instantiation.
	 */
	muted?: boolean;
	/**
	 * Defaults to `false`. Controls whether the video should automatically play again when finished.
	 */
	loop?: boolean;
	/**
	 * Defaults to `false`. Controls whether the video should automatically start playing when the page loads. If `autoplay` is set to `true`, `muted` will also be set to `true`.
	 */
	autoplay?: boolean;
	/**
	 * Defaults to `undefined`. Defines the image that should be used as the thumbnail for the video.
	 */
	thumbnail?: string;
	/**
	 * Defaults to `false`. Determines whether the video is vertically oriented.
	 */
	vertical?: boolean;
	/**
	 * Defaults to `false`. Controls whether the video is playing for use with slides or custom controls.
	 */
	playing?: boolean;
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
} & SVComponent &
	React.HTMLAttributes<HTMLDivElement>;

/**
 * The Video component acts as a wrapper for the ReactPlayer component. It is used to display videos from virtually any source.
 */
const VideoPlayer = forwardRef<HTMLDivElement, VideoProps>(
	function Video(
		{
			source,
			controls = true,
			muted = true,
			loop = false,
			autoplay = false,
			thumbnail = undefined,
			vertical = false,
			playing,
			onPlay,
			onPause,
			reset,
			handleReset,
			className = '',
			...otherProps
		},
		ref,
	) {
		const classes = getClasses({
			classes: [
				'video-player',
				vertical ? 'vertical' : '',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});
		const playIcon = (
			<IconButton
				def={faPlay}
				label='play video'
			/>
		);
		const defaultVideoSource = source;
		const [videoUrl, setVideoUrl] = useState(source);
		const [playingStatus, setPlayingStatus] = useState(false);
		const playerRef = useRef<ReactPlayer>(null);

		useEffect(() => {
			if (playing) {
				setPlayingStatus(playing);
			} else if (thumbnail) {
				setPlayingStatus(true);
			} else {
				setPlayingStatus(autoplay);
			}
		}, [playing, thumbnail, autoplay]);

		useEffect(() => {
			if (playerRef.current && reset === true) {
				playerRef.current.seekTo(0);
				setVideoUrl('');
				if (handleReset) {
					handleReset(false);
				}
			}
			if (playerRef.current && reset === false) {
				setVideoUrl(defaultVideoSource);
			}
		}, [reset, playerRef, handleReset, defaultVideoSource]);

		return (
			<ErrorBoundary name='Video Player'>
				<div
					className={classes}
					ref={ref}
					{...otherProps}
				>
					<ReactPlayer
						ref={playerRef}
						className={styles['video-player']}
						url={videoUrl}
						controls={controls}
						muted={autoplay ? true : muted}
						volume={1}
						loop={loop}
						playing={playingStatus}
						playsinline={autoplay}
						playIcon={playIcon}
						light={thumbnail || false}
						onPlay={onPlay}
						onPause={onPause}
						width='auto'
						height='auto'
					/>
				</div>
			</ErrorBoundary>
		);
	},
);

export default VideoPlayer;
