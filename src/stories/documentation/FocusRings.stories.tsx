import React from 'react';

export default {
	title: 'Universal Styles/Focus Ring',
};

export const FocusRing = () => {
	type Ring = {
		name: string;
		color: string;
		opacity?: number;
		duotone?: boolean;
		invert?: boolean;
	};

	const ringData: Ring[] = [
		{ name: 'ring-brand', color: 'brand-500' },
		{
			name: 'ring-brand-white',
			color: 'brand-500',
			duotone: true,
			invert: true,
		},
		{ name: 'ring-gray', color: 'gray-400' },
		{
			name: 'ring-white',
			color: 'base-white',
			invert: true,
		},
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
						style={
							ring.invert
								? {
										backgroundColor:
											'var(--gray-300)',
										padding: 12,
								  }
								: { padding: 12 }
						}
					>
						<div
							style={{
								display: 'flex',
								flexDirection: 'column',
								outline: `var(--${ring.name})`,
								boxShadow: ring.duotone
									? `var(--${ring.name}-box-shadow)`
									: 'none',
								outlineOffset: ring.duotone
									? `var(--${ring.name}-outline-offset)`
									: 'none',
								borderRadius: 'var(--radius-xl)',
								width: '200px',
								height: '100%',
								minHeight: 120,
								padding: 'var(--space-4)',
							}}
						>
							<p
								style={{
									fontSize:
										'var(--font-size-body-md)',
									paddingBottom: 'var(--space-4)',
									marginBottom: 'auto',
								}}
							>
								{ring.name}
							</p>
							<p
								style={{
									fontSize:
										'var(--font-size-body-md)',
								}}
							>
								{ring.color}
							</p>
							{!!ring.opacity && (
								<p
									style={{
										fontSize:
											'var(--font-size-body-md)',
									}}
								>
									{ring.opacity}% opacity
								</p>
							)}
						</div>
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

export const UtilityClasses = ({
	className = 'focus-visible-ring-brand',
}: {
	className: string;
}) => {
	return (
		<>
			<p>
				These are utility classes that can be used to add focus
				rings to any interactive element, using the
				`focus-visible` selector.
			</p>
			<br />
			<div
				style={{
					backgroundColor: 'var(--gray-300)',
					display: 'inline-block',
					padding: 'var(--space-4)',
				}}
			>
				<button
					style={{
						borderRadius: 'var(--radius-xl)',
						padding: 'var(--space-4)',
						backgroundColor: 'var(--gray-600)',
						color: 'var(--base-white)',
						width: 300,
						textAlign: 'center',
					}}
					className={className}
				>
					.{className}
				</button>
			</div>
		</>
	);
};
UtilityClasses.args = {
	className: 'focus-visible-ring-brand',
};
UtilityClasses.argTypes = {
	className: {
		options: [
			'focus-visible-ring-brand',
			'focus-visible-ring-brand-white',
			'focus-visible-ring-gray',
			'focus-visible-ring-white',
			'focus-visible-ring-error',
		],
		control: {
			type: 'select',
			labels: {
				Brand: 'focus-visible-ring-brand',
				BrandWhite: 'focus-visible-ring-brand-white',
				Gray: 'focus-visible-ring-gray',
				White: 'focus-visible-ring-white',
				Error: 'focus-visible-ring-error',
			},
		},
	},
};
