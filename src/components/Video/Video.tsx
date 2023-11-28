import React, { forwardRef } from 'react';
import dynamic from 'next/dynamic';
import { VideoProps } from './VideoPlayer';
import { getClasses } from '../../lib/componentLib';
import styles from './Video.module.css';
import ErrorBoundary from '../ErrorBoundary';

const VideoPlayer = dynamic(() => import('./VideoPlayer'), {
	ssr: false,
});

const Video = forwardRef<HTMLDivElement, VideoProps>(
	function DynamicVideo({ vertical, className = '', ...props }, ref) {
		const classes = getClasses({
			classes: [
				'video',
				vertical ? 'vertical' : '',
				...className.trim().split(' '),
			],
			cssModules: [styles],
		});
		return (
			<ErrorBoundary name='Video'>
				<VideoPlayer
					className={classes}
					ref={ref}
					{...props}
				/>
			</ErrorBoundary>
		);
	},
);

export default Video;
