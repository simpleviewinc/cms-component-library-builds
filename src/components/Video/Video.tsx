import React, { forwardRef } from 'react';
import dynamic from 'next/dynamic';
// eslint-disable-next-line import/no-named-default
import IconButton from '../IconButton';
import { SVComponent } from '../../types/shared';
import { getClasses } from '../../lib/componentLib';
import styles from './Video.module.css';

const ReactPlayer = dynamic(() => import('react-player/lazy'), {
	ssr: false,
});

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
	poster?: string;
	/**
	 * Defaults to `false`. Determines whether the video is vertically oriented.
	 */
	vertical?: boolean;
} & SVComponent &
	React.HTMLAttributes<HTMLDivElement>;

/**
 * The Video component acts as a wrapper for the ReactPlayer component. It is used to display videos from virtually any source.
 */
const Video = forwardRef<HTMLDivElement, VideoProps>(function Video(
	{
		source,
		controls = true,
		muted = true,
		loop = false,
		autoplay = false,
		poster = undefined,
		vertical = false,
		className = '',
		...otherProps
	},
	ref,
) {
	const classes = getClasses({
		classes: [
			'video',
			vertical ? 'vertical' : '',
			...className.trim().split(' '),
		],
		cssModules: [styles],
	});
	const playIcon = (
		<IconButton
			iconName='play'
			label='play video'
			iconAppearance='solid'
		/>
	);

	return (
		<div
			className={classes}
			ref={ref}
			{...otherProps}
		>
			<ReactPlayer
				className={styles['video-player']}
				url={source}
				controls={controls}
				muted={autoplay ? true : muted}
				volume={1}
				loop={loop}
				playing={poster ? true : autoplay}
				playsinline={autoplay}
				playIcon={playIcon}
				light={poster || false}
				width='auto'
				height='auto'
			/>
		</div>
	);
});

export default Video;
