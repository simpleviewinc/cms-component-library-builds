import React from 'react';

export default {
	title: 'Universal Styles/Focus Ring',
};

export const FocusRing = () => {
	type Ring = {
		name: string;
		color: string;
		opacity: number;
	};

	const ringData: Ring[] = [
		{ name: 'ring-brand', color: 'brand-500', opacity: 24 },
		{ name: 'ring-gray', color: 'gray-400', opacity: 14 },
		{ name: 'ring-gray-secondary', color: 'gray-400', opacity: 20 },
		{ name: 'ring-error', color: 'error-500', opacity: 24 },
	];

	return (
		<>
			<h3>Focus rings</h3>
			<p
				style={{
					marginBottom: 'var(--space-6)',
					fontSize: 'var(--font-size-text-md)',
				}}
			>
				Single layer focus rings are used for elements such as
				toggles and checkboxes that don’t require a shadow. By
				default the focus ring will only show when in the
				`focus-visible` pseudo-state.
			</p>
			<div
				style={{
					display: 'flex',
					gap: 'var(--space-2)',
					rowGap: 'var(--space-4)',
					columnGap: 'var(--space-4)',
					flexWrap: 'wrap',
				}}
			>
				{ringData.map((ring: Ring) => (
					<div
						key={ring.name}
						style={{
							display: 'flex',
							flexDirection: 'column',
							outline: `var(--${ring.name})`,
							borderRadius: 'var(--radius-xl)',
							width: '200px',
							padding: 'var(--space-4)',
						}}
					>
						<p
							style={{
								fontSize: 'var(--font-size-body-md)',
								marginBottom: 'var(--space-4)',
							}}
						>
							--{ring.name}
						</p>
						<p
							style={{
								fontSize: 'var(--font-size-body-md)',
							}}
						>
							{ring.color}
						</p>
						<p
							style={{
								fontSize: 'var(--font-size-body-md)',
							}}
						>
							{ring.opacity}% opacity
						</p>
					</div>
				))}
			</div>
		</>
	);
};

FocusRing.parameters = {
	controls: {
		hideNoControlsWarning: true,
	},
};
