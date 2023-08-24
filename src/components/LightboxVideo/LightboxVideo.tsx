import React, { forwardRef } from 'react';
import Video from '../Video';
import { Text } from '../Text';
import { SVComponent } from '../../types/shared';

export type LightboxVideoProps = {
	source: string;
	caption?: string;
} & SVComponent;

const LightboxVideo = forwardRef<HTMLDivElement, LightboxVideoProps>(
	function LightboxVideo(
		{ source, caption = '', className = '', ...props },
		ref,
	) {
		return (
			<div
				ref={ref}
				className={className}
				{...props}
			>
				<Video source={source} />
				<Text variant='lightBoxCaption'>{caption}</Text>
			</div>
		);
	},
);

export default LightboxVideo;
