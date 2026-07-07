import React, { useState, useEffect } from 'react';
import { getClasses } from '../../lib/componentLib';
import Video from '../Video';
import { Text } from '../Text';
import ErrorBoundary from '../ErrorBoundary';
import styles from './LightboxVideo.module.css';
/**
 * The Lightbox Video is for displaying videos inside the lightbox suite and is used in the Lightbox Media component.
 */
const LightboxVideo = ({ source, caption = '', isPlaying = false, onPlay, onPause, reset, handleReset, isOpen, className = '', ref, ...props }) => {
    const classes = getClasses({
        classes: ['lightbox-video', ...className.trim().split(' ')],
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
    function defaultReset(bool) {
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
    return (React.createElement(ErrorBoundary, { name: 'Lightbox Video' },
        React.createElement("div", { ref: ref, className: classes, ...props },
            React.createElement(Video, { className: styles.video, source: source, playing: isVideoPlaying, onPlay: onPlayFunction, onPause: onPauseFunction, reset: defaultResetState, handleReset: onResetFunction }),
            React.createElement(Text, { className: styles.caption, variant: 'textXs', weight: 'regular' }, caption))));
};
export default LightboxVideo;
