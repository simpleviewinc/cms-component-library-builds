import React from 'react';

const PlayButtonIconOutline = () => {
	return (
		<svg
			xmlns='http://www.w3.org/2000/svg'
			width='80'
			height='80'
			viewBox='0 0 80 80'
			fill='none'
		>
			<g filter='url(#filter0_b_1377_12826)'>
				<rect
					x='1.5'
					y='1.5'
					width='77'
					height='77'
					rx='38.5'
					stroke='white'
					strokeWidth='3'
				/>
				<path
					d='M56.25 37.904C57.9167 38.8355 57.9167 41.1645 56.25 42.096L33.75 54.6721C32.0833 55.6037 30 54.4392 30 52.5761L30 27.4239C30 25.5608 32.0833 24.3963 33.75 25.3279L56.25 37.904Z'
					fill='white'
				/>
			</g>
			<defs>
				<filter
					id='filter0_b_1377_12826'
					x='-16'
					y='-16'
					width='112'
					height='112'
					filterUnits='userSpaceOnUse'
					colorInterpolationFilters='sRGB'
				>
					<feFlood
						floodOpacity='0'
						result='BackgroundImageFix'
					/>
					<feGaussianBlur
						in='BackgroundImageFix'
						stdDeviation='8'
					/>
					<feComposite
						in2='SourceAlpha'
						operator='in'
						result='effect1_backgroundBlur_1377_12826'
					/>
					<feBlend
						mode='normal'
						in='SourceGraphic'
						in2='effect1_backgroundBlur_1377_12826'
						result='shape'
					/>
				</filter>
			</defs>
		</svg>
	);
};

export default PlayButtonIconOutline;
