import React from 'react';

const PlayButtonIconOpaque = () => {
	return (
		<svg
			xmlns='http://www.w3.org/2000/svg'
			width='50'
			height='50'
			viewBox='0 0 50 50'
			fill='none'
		>
			<g filter='url(#filter0_b_477_12480)'>
				<path
					data-sv-play-button-fill-path
					fillRule='evenodd'
					clipRule='evenodd'
					d='M25 50C38.8071 50 50 38.8071 50 25C50 11.1929 38.8071 0 25 0C11.1929 0 0 11.1929 0 25C0 38.8071 11.1929 50 25 50ZM21.0937 34.1701L35.1562 26.31C36.1979 25.7278 36.1979 24.2722 35.1562 23.69L21.0938 15.8299C20.0521 15.2477 18.75 15.9755 18.75 17.1399V32.8601C18.75 34.0245 20.0521 34.7523 21.0937 34.1701Z'
				/>
			</g>
			<defs>
				<filter
					id='filter0_b_477_12480'
					x='-16'
					y='-16'
					width='82'
					height='82'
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
						result='effect1_backgroundBlur_477_12480'
					/>
					<feBlend
						mode='normal'
						in='SourceGraphic'
						in2='effect1_backgroundBlur_477_12480'
						result='shape'
					/>
				</filter>
			</defs>
		</svg>
	);
};

export default PlayButtonIconOpaque;
