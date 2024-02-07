import React, { forwardRef } from 'react';
import { VideoProps } from './VideoPlayer';
import { getClasses } from '../../lib/componentLib';
import styles from './Video.module.css';
import ErrorBoundary from '../ErrorBoundary';

const VideoPlayer = React.lazy(() => import('./VideoPlayer'));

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
				<React.Suspense fallback={<div />}>
					<VideoPlayer
						className={classes}
						ref={ref}
						{...props}
					/>
				</React.Suspense>
			</ErrorBoundary>
		);
	},
);

export default Video;
