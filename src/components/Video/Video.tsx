import React, { forwardRef } from 'react';
import dynamic from 'next/dynamic';
import { VideoProps } from './VideoPlayer';
import { getClasses } from '../../lib/componentLib';
import styles from './Video.module.css';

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
			<VideoPlayer
				className={classes}
				ref={ref}
				{...props}
			/>
		);
	},
);

export default Video;
