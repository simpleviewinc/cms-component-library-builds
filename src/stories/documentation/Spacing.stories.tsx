import React from 'react';

export default {
	title: 'Universal Styles/Spacing',
};

export const Spacing = () => {
	type Space = {
		name: string;
		sizeRem: number;
		sizePx: number;
	};

	const spacingData: Space[] = [
		{ name: 'space-0', sizeRem: 0, sizePx: 0 },
		{ name: 'space-05', sizeRem: 0.125, sizePx: 2 },
		{ name: 'space-1', sizeRem: 0.25, sizePx: 4 },
		{ name: 'space-2', sizeRem: 0.5, sizePx: 8 },
		{ name: 'space-3', sizeRem: 0.75, sizePx: 12 },
		{ name: 'space-4', sizeRem: 1, sizePx: 16 },
		{ name: 'space-5', sizeRem: 1.25, sizePx: 20 },
		{ name: 'space-6', sizeRem: 1.5, sizePx: 24 },
		{ name: 'space-8', sizeRem: 2, sizePx: 32 },
		{ name: 'space-10', sizeRem: 2.5, sizePx: 40 },
		{ name: 'space-12', sizeRem: 3, sizePx: 48 },
		{ name: 'space-16', sizeRem: 4, sizePx: 64 },
		{ name: 'space-20', sizeRem: 5, sizePx: 80 },
		{ name: 'space-24', sizeRem: 6, sizePx: 96 },
		{ name: 'space-32', sizeRem: 8, sizePx: 128 },
		{ name: 'space-40', sizeRem: 10, sizePx: 160 },
		{ name: 'space-48', sizeRem: 12, sizePx: 192 },
		{ name: 'space-56', sizeRem: 14, sizePx: 224 },
		{ name: 'space-64', sizeRem: 16, sizePx: 256 },
		{ name: 'space-80', sizeRem: 20, sizePx: 320 },
		{ name: 'space-96', sizeRem: 24, sizePx: 384 },
		{ name: 'space-120', sizeRem: 30, sizePx: 480 },
		{ name: 'space-140', sizeRem: 35, sizePx: 560 },
		{ name: 'space-160', sizeRem: 40, sizePx: 640 },
		{ name: 'space-180', sizeRem: 45, sizePx: 720 },
		{ name: 'space-192', sizeRem: 48, sizePx: 768 },
		{ name: 'space-256', sizeRem: 64, sizePx: 1024 },
		{ name: 'space-320', sizeRem: 80, sizePx: 1280 },
		{ name: 'space-360', sizeRem: 90, sizePx: 1440 },
		{ name: 'space-400', sizeRem: 100, sizePx: 1600 },
		{ name: 'space-480', sizeRem: 120, sizePx: 1920 },
	];

	return (
		<div
			style={{
				display: 'flex',
				flexDirection: 'column',
				gap: 'var(--space-2)',
				overflowX: 'scroll',
			}}
		>
			<div
				style={{
					display: 'grid',
					gridTemplateColumns: '120px 100px 100px 1fr',
				}}
			>
				<p style={{ fontSize: 'var(--font-size-display-xs)' }}>
					Variable
				</p>
				<p style={{ fontSize: 'var(--font-size-display-xs)' }}>
					REM
				</p>
				<p style={{ fontSize: 'var(--font-size-display-xs)' }}>
					PX
				</p>
			</div>
			{spacingData.map((space: Space) => (
				<div
					key={space.name}
					style={{
						display: 'grid',
						gridTemplateColumns: '120px 100px 100px 1fr',
						alignItems: 'center',
					}}
				>
					<p style={{ fontSize: 'var(--font-size-body-md)' }}>
						--{space.name}
					</p>
					<p style={{ fontSize: 'var(--font-size-body-md)' }}>
						{space.sizeRem} rem
					</p>
					<p style={{ fontSize: 'var(--font-size-body-md)' }}>
						{space.sizePx} px
					</p>
					<span
						style={{
							display: 'inline-block',
							backgroundColor: 'var(--brand-500)',
							width: `${space.sizeRem}rem`,
							height: 'var(--space-4)',
						}}
					/>
				</div>
			))}
		</div>
	);
};

Spacing.parameters = {
  controls: {
    hideNoControlsWarning: true
  }
};