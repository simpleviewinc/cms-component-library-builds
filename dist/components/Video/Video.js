import React from 'react';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Video.module.css';
const VideoPlayer = React.lazy(() => import('./VideoPlayer'));
const Video = ({ vertical, className = '', ref, ...props }) => {
    const classes = getClasses({
        classes: [
            'video',
            vertical ? 'vertical' : '',
            ...className.trim().split(' '),
        ],
        cssModules: [styles],
    });
    return (React.createElement(ErrorBoundary, { name: 'Video' },
        React.createElement(React.Suspense, { fallback: React.createElement("div", null) },
            React.createElement(VideoPlayer, { className: classes, ref: ref, ...props }))));
};
export default Video;
