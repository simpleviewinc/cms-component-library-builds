import React from 'react';
import { Text } from '../../components';

const description = `
Each CSS custom property for widths also has a \`--width-X-with-margin\`
variant, which adds twice the value of \`--page-margin\` to the content width.
This can be used in conjunction with \`padding: var(--page-margin)\` to
add page margins to the content while keeping it centered with \`margin: 0 auto\`
and respecting the appropriate width.
`;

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
	const widths = ['width-text', 'width-media', 'width-content']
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
					withPadding: true,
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
							width: '100%',
							border: '1px solid var(--gray-300)',
							backgroundColor: 'var(--gray-100)',
							maxWidth: `var(--${width.name})`,
							margin: '0 auto',
							padding: width.withPadding
								? '0 var(--page-margin)'
								: undefined,
						}}
					>
						<div style={divStyle}>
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
					</div>
				);
			})}
		</div>
	);
};

ContentWidths.parameters = {
	docs: {
		description: {
			story: description,
		},
	},
	controls: {
		hideNoControlsWarning: true,
	},
	layout: 'fullscreen',
};
