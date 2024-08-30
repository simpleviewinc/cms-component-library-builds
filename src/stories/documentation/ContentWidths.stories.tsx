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
	const widths = [
		'width-compact',
		'width-text',
		'width-media',
		'width-content',
		'width-feature',
		'width-double',
	]
		.map((width) => {
			const widthRem = parseNumber(`--${width}`);
			const widthPx = widthRem * 16;

			return [
				{
					name: width,
					sizeRem: widthRem,
					sizePx: widthPx,
				},
				{
					name: `${width}-with-margin`,
					size: `${widthRem}rem + (var(--page-margin) * 2)`,
				},
			];
		})
		.flat();
	const divStyle = {
		display: 'flex',
		flexDirection: 'column',
		alignItems: 'center',
		justifyContent: 'center',
		width: '100%',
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
							maxWidth: `var(--${width.name})`,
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
