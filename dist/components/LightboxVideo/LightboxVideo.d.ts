import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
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
} & SVComponentWithRef;
/**
 * The Lightbox Video is for displaying videos inside the lightbox suite and is used in the Lightbox Media component.
 */
declare const LightboxVideo: ({ source, caption, isPlaying, onPlay, onPause, reset, handleReset, isOpen, className, ref, ...props }: LightboxVideoProps) => React.JSX.Element;
export default LightboxVideo;
