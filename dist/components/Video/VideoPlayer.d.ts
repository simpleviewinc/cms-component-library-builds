import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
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
} & SVComponentWithRef;
/**
 * The Video component acts as a wrapper for the ReactPlayer component. It is used to display videos from virtually any source.
 */
declare const VideoPlayer: ({ source, controls, muted, loop, autoplay, thumbnail, vertical, playing, onPlay, onPause, reset, handleReset, className, ref, ...otherProps }: VideoProps) => React.JSX.Element;
export default VideoPlayer;
