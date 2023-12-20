import React from 'react';

import styles from './CornerRadius.module.css';

export default {
	title: 'Universal Styles/Corner Radius',
};

const radii = [
	'none',
	'xxs',
	'xs',
	'sm',
	'md',
	'lg',
	'xl',
	'2xl',
	'3xl',
	'4xl',
	'full',
];

export const CornerRadius = () => {
	const [sizes, setSizes] = React.useState<{ [key: string]: string }>(
		{},
	);

	React.useEffect(() => {
		if (typeof window === 'undefined') return;

		const vars: { [key: string]: string } = {};

		const root = document.documentElement;
		const rootStyles = getComputedStyle(root);

		radii.forEach((radius) => {
			const size = rootStyles.getPropertyValue(
				`--radius-${radius}`,
			);
			vars[radius] = size;
		});

		setSizes(vars);
	}, []);

	if (Object.keys(sizes).length < 1) return null;

	return (
		<div className={styles.root}>
			<div
				className={styles.boxes}
				style={{ display: 'flex', flexWrap: 'wrap', gap: 32 }}
			>
				{radii.map((radius) => (
					<div
						key={radius}
						className={styles.box}
						style={{
							borderRadius: `var(--radius-${radius})`,
						}}
					>
						radius-{radius}
					</div>
				))}
			</div>
			<table className={styles.table}>
				<thead>
					<tr>
						<th>Name</th>
						<th>Size (16px base)</th>
						<th>Pixels</th>
						<th>Radius</th>
					</tr>
				</thead>
				<tbody>
					{radii.map((radius) => (
						<tr key={radius}>
							<td>radius-{radius}</td>
							<td>{sizes[radius]}</td>
							<td>
								{/rem$/.test(sizes[radius])
									? `${String(
											parseFloat(
												sizes[radius].replace(
													/[^\d.]/g,
													'',
												),
											) * 16,
									  )}px`
									: sizes[radius]}
							</td>
							<td>
								<div
									className={styles.rad}
									style={{
										borderTopRightRadius: `var(--radius-${radius})`,
									}}
								/>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
};

CornerRadius.parameters = {
	controls: {
		hideNoControlsWarning: true,
	},
};
