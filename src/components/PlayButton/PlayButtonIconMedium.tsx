import React from 'react';

const PlayButtonIconMedium = () => {
	return (
		<svg
			xmlns='http://www.w3.org/2000/svg'
			width={50}
			height={50}
			fill='none'
		>
			<g filter='url(#a)'>
				<path
					data-sv-play-button-fill-path
					fillRule='evenodd'
					d='M25 50c13.807 0 25-11.193 25-25S38.807 0 25 0 0 11.193 0 25s11.193 25 25 25Zm-3.906-15.83 14.062-7.86a1.489 1.489 0 0 0 0-2.62l-14.062-7.86c-1.042-.582-2.344.146-2.344 1.31v15.72c0 1.165 1.302 1.892 2.344 1.31Z'
					clipRule='evenodd'
				/>
			</g>
			<defs>
				<filter
					id='a'
					width={82}
					height={82}
					x={-16}
					y={-16}
					colorInterpolationFilters='sRGB'
					filterUnits='userSpaceOnUse'
				>
					<feFlood
						floodOpacity={0}
						result='BackgroundImageFix'
					/>
					<feGaussianBlur
						in='BackgroundImageFix'
						stdDeviation={8}
					/>
					<feComposite
						in2='SourceAlpha'
						operator='in'
						result='effect1_backgroundBlur_477_12480'
					/>
					<feBlend
						in='SourceGraphic'
						in2='effect1_backgroundBlur_477_12480'
						result='shape'
					/>
				</filter>
			</defs>
		</svg>
	);
};

export default PlayButtonIconMedium;
