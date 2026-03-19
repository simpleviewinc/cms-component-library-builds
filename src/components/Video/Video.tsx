import React from 'react';
import { VideoProps } from './VideoPlayer';
import { getClasses } from '../../lib/componentLib';
import ErrorBoundary from '../ErrorBoundary';
import styles from './Video.module.css';

const VideoPlayer = React.lazy(() => import('./VideoPlayer'));

const Video = ({
	vertical,
	className = '',
	ref,
	...props
}: VideoProps) => {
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
};

export default Video;
