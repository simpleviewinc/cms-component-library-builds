import React from 'react';

export default {
	title: 'Universal Styles/Text Shadows',
};

export const TextShadows = () => {
	type TextShadow = {
		name: string;
		text: string;
		bgImg: boolean;
	};

	const shadowData: TextShadow[] = [
		{ name: 'text-shadow-sm', text: 'Small', bgImg: false },
		{ name: 'text-shadow-md', text: 'Medium', bgImg: false },
	];

	return (
		<div
			style={{
				display: 'flex',
				gap: 'var(--space-6)',
				flexDirection: 'column',
			}}
		>
			<div
				style={{
					display: 'flex',
					gap: 'var(--space-6)',
					flexWrap: 'wrap',
				}}
			>
				{shadowData.map((shadow: TextShadow) => (
					<div
						key={`${shadow.name}_${shadow.bgImg && 'bg'}`}
						style={{
							display: 'flex',
							flexDirection: 'column',
							justifyContent: 'center',
							alignItems: 'center',
							borderRadius: 'var(--radius-xl)',
							minWidth: '300px',
							aspectRatio: '460/306',
							padding: 'var(--space-8)',
							background: shadow.bgImg
								? 'url("https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1748&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")'
								: 'none',
							backgroundSize: 'cover',
						}}
					>
						<p
							style={{
								color: 'var(--base-white)',
								fontSize: 'var(--font-size-display-lg)',
								fontWeight:
									'var(--font-weight-semibold)',
								textShadow: `var(--${shadow.name})`,
							}}
						>
							{shadow.text}
						</p>
					</div>
				))}
			</div>
			<div
				style={{
					display: 'flex',
					gap: 'var(--space-6)',
					flexWrap: 'wrap',
				}}
			>
				{shadowData.map((shadow: TextShadow) => (
					<div
						key={`${shadow.name}_bg`}
						style={{
							display: 'flex',
							flexDirection: 'column',
							justifyContent: 'center',
							alignItems: 'center',
							borderRadius: 'var(--radius-xl)',
							minWidth: '300px',
							aspectRatio: '460/306',
							padding: 'var(--space-8)',
							background:
								'url("https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1748&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")',
							backgroundSize: 'cover',
						}}
					>
						<p
							style={{
								color: 'var(--base-white)',
								fontSize: 'var(--font-size-display-lg)',
								fontWeight:
									'var(--font-weight-semibold)',
								textShadow: `var(--${shadow.name})`,
							}}
						>
							{shadow.text}
						</p>
					</div>
				))}
			</div>
		</div>
	);
};

TextShadows.parameters = {
	controls: {
		hideNoControlsWarning: true,
	},
};
