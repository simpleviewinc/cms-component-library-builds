import React, { useState, useEffect, useRef } from 'react';
import { faPlay } from '@fortawesome/pro-solid-svg-icons';
import ReactPlayer from 'react-player';
import IconButton from '../IconButton';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Video.module.css';
/**
 * The Video component acts as a wrapper for the ReactPlayer component. It is used to display videos from virtually any source.
 */
const VideoPlayer = ({ source, controls = true, muted = true, loop = false, autoplay = false, thumbnail = undefined, vertical = false, playing, onPlay, onPause, reset, handleReset, className = '', ref, ...otherProps }) => {
    const classes = getClasses({
        classes: [
            'video-player',
            vertical ? 'vertical' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    const playIcon = (React.createElement(IconButton, { def: faPlay, label: 'play video' }));
    const defaultVideoSource = source;
    const [videoUrl, setVideoUrl] = useState(source);
    const [playingStatus, setPlayingStatus] = useState(false);
    const playerRef = useRef(null);
    useEffect(() => {
        if (playing) {
            setPlayingStatus(playing);
        }
        else if (thumbnail) {
            setPlayingStatus(true);
        }
        else {
            setPlayingStatus(autoplay);
        }
    }, [playing, thumbnail, autoplay]);
    useEffect(() => {
        if (playerRef.current && reset === true) {
            setVideoUrl('');
            setTimeout(() => {
                setVideoUrl(source); // Remounts the player at the beginning
                if (handleReset)
                    handleReset(false);
            }, 10);
        }
        if (playerRef.current && reset === false) {
            setVideoUrl(defaultVideoSource);
        }
    }, [reset, playerRef, handleReset, defaultVideoSource, source]);
    return (React.createElement(ErrorBoundary, { name: 'Video Player' },
        React.createElement("div", { className: classes, ref: ref, ...otherProps },
            React.createElement(ReactPlayer, { ref: playerRef, className: styles['video-player'], src: videoUrl, controls: controls, muted: autoplay ? true : muted, volume: 1, loop: loop, playing: playingStatus, playsInline: autoplay, playIcon: playIcon, light: thumbnail || false, onPlay: onPlay, onPause: onPause, width: 'auto', height: 'auto' }))));
};
export default VideoPlayer;
