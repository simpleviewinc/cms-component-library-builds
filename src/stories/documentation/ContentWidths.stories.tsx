import React from 'react';
import { Text } from '../../components';

export default {
	title: 'Universal Styles/Content Widths',
};

function parseNumber(CSSVariable: string) {
	const htmlElement = document.querySelector(
		'html',
	) as HTMLHtmlElement;
	const computedStyles = window
		.getComputedStyle(htmlElement)
		.getPropertyValue(CSSVariable);

	return parseFloat(computedStyles);
}

export const ContentWidths = () => {
	const widthCompact = parseNumber('--width-compact');
	const widthContent = parseNumber('--width-content');
	const widthImageBox = parseNumber('--width-media');
	const widthFeature = parseNumber('--width-feature');
	const widthDouble = parseNumber('--width-double');
	const widths = [
		{
			name: 'width-compact',
			sizeRem: widthCompact,
			sizePx: Number(widthCompact) * 16,
		},
		{
			name: 'width-compact-with-margin',
			size: `${widthCompact}rem - (var(--page-margin) * 2)`,
		},
		{
			name: 'width-content',
			sizeRem: widthContent,
			sizePx: Number(widthContent) * 16,
		},
		{
			name: 'width-content-with-margin',
			size: `${widthContent}rem - (var(--page-margin) * 2)`,
		},
		{
			name: 'width-media',
			sizeRem: widthImageBox,
			sizePx: Number(widthImageBox) * 16,
		},
		{
			name: 'width-media-with-margin',
			size: `${widthImageBox}rem - (var(--page-margin) * 2)`,
		},
		{
			name: 'width-feature',
			sizeRem: widthFeature,
			sizePx: Number(widthFeature) * 16,
		},
		{
			name: 'width-feature-with-margin',
			size: `${widthFeature}rem - (var(--page-margin) * 2)`,
		},
		{
			name: 'width-double',
			sizeRem: widthDouble,
			sizePx: Number(widthDouble) * 16,
		},
		{
			name: 'width-double-with-margin',
			size: `${widthDouble}rem - (var(--page-margin) * 2)`,
		},
		{
			name: 'width-max-content',
			size: `100% - (var(--page-margin) * 2)`,
		},
	];
	const divStyle = {
		display: 'flex',
		flexDirection: 'column',
		alignItems: 'center',
		justifyContent: 'center',
		height: '200px',
		margin: '0 auto',
		background: 'var(--gray-200)',
	} as React.CSSProperties;

	return (
		<div
			style={{
				position: 'relative',
				display: 'grid',
				gridTemplateColumns: 'minmax(0, 1fr)',
				gap: '1rem',
				padding: 'var(--space-5) 0',
				textAlign: 'center',
			}}
		>
			<div
				style={{
					position: 'sticky',
					top: 0,
					display: 'flex',
					justifyContent: 'space-between',
					width: '100%',
				}}
			>
				{['id-1', 'id-2'].map((el) => {
					return (
						<div
							key={el}
							style={{
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								width: 'var(--page-margin)',
								height: '200px',
								textAlign: 'center',
								background: 'rgba(0, 0, 0, 0.15)',
							}}
						>
							<Text
								weight='bold'
								style={{
									writingMode: 'vertical-rl',
									textOrientation: 'mixed',
									rotate: '180deg',
								}}
							>
								--page-margin
							</Text>
						</div>
					);
				})}
			</div>
			{widths.map((width) => {
				return (
					<div
						key={width.name}
						style={{
							...divStyle,
							width: width.size
								? 'var(--width-max-content)'
								: '100%',
							maxWidth: width.size
								? `var(--${width.name})`
								: `${width.sizePx}px`,
						}}
					>
						<Text weight='bold'>--{width.name}</Text>
						{!width.size ? (
							<>
								<Text>{width.sizePx} px</Text>
								<Text>{width.sizeRem} rem</Text>
							</>
						) : (
							<Text>{width.size}</Text>
						)}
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
	layout: 'fullscreen',
};
