import React from 'react';
import { Text } from '../../components';

export default {
	title: 'Universal Styles/Content Widths',
};

export const ContentWidths = () => {
	const widths = [
		{
			name: 'width-compact',
			sizeRem: 37.5,
			sizePx: 600,
		},
		{
			name: 'width-content',
			sizeRem: 56.25,
			sizePx: 900,
		},
		{
			name: 'width-image-box',
			sizeRem: 67.5,
			sizePx: 1080,
		},
		{
			name: 'width-feature',
			sizeRem: 90,
			sizePx: 1440,
		},
		{
			name: 'width-double',
			sizeRem: 112.5,
			sizePx: 1800,
		},
	];

	return (
		<div
			style={{
				display: 'grid',
				gridTemplateColumns: 'minmax(0, 1fr)',
				gap: '1rem',
				textAlign: 'center',
			}}
		>
			{widths.map((width) => {
				return (
					<div
						key={width.name}
						style={{
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							justifyContent: 'center',
							width: '100%',
							maxWidth: `${width.sizePx}px`,
							height: '400px',
							margin: '0 auto',
							background: 'var(--gray-200)',
						}}
					>
						<Text weight='bold'>--{width.name}</Text>
						<Text>{width.sizePx} px</Text>
						<Text>{width.sizeRem} rem</Text>
					</div>
				);
			})}
		</div>
	);
};

ContentWidths.parameters = {
	controls: {
		hideNoControlsWarning: true,
	},
};
