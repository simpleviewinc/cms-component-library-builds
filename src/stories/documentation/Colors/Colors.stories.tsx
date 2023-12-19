import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';

import styles from './Colors.module.css';

const dfltScale = [
	25, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950,
];

const colors = [
	{ group: 'base', scale: ['white', 'black'] },
	{ group: 'gray', scale: dfltScale },
	{ group: 'brand', scale: dfltScale },
	{ group: 'error', scale: dfltScale },
	{ group: 'warning', scale: dfltScale },
	{ group: 'success', scale: dfltScale },
] as const;

export type ColorsProps = {
	/**
	 * Sets the color group to display
	 */
	group: string;
}

const Swatch = ({ name, group }: { name: string; group: string }) => {
	const [colorValue, setColorValue] = React.useState('');

	React.useEffect(() => {
		if (typeof window === 'undefined') return;

		setColorValue(
			window
				.getComputedStyle(document.documentElement)
				.getPropertyValue(`--${group}-${name}`),
		);
	}, [group, name]);

	return (
		<div className={styles.swatch}>
			<div
				className={styles['swatch-color']}
				style={{ backgroundColor: `var(--${group}-${name})` }}
			/>
			<div className={styles['swatch-info']}>
				<div className={styles['swatch-name']}>
					{Number.isNaN(parseInt(name, 10))
						? name.charAt(0).toUpperCase() + name.slice(1)
						: name}
				</div>
				<div className={styles['swatch-value']}>
					{colorValue}
				</div>
			</div>
		</div>
	);
};

const ColorsComponent: React.FC<ColorsProps> = ({ group = 'base' }) => {
	const scale = colors.find((c) => c.group === group)?.scale || [];
	return (
		<div className={styles.root}>
					{scale.map((name) => (
						<Swatch
							key={name}
							name={String(name)}
							group={String(group)}
						/>
					))}
		</div>
	);
};

export default {
	title: 'Universal Styles/Colors',
	component: ColorsComponent,
} as ComponentMeta<typeof ColorsComponent>;

const Template: ComponentStory<typeof ColorsComponent> = (args) => (
	<ColorsComponent {...args} />
);

export const Colors = Template.bind({});
Colors.args = {
	group: 'brand',
};
Colors.argTypes = {
	group: {
		control: {
			type: 'select',
			options: colors.map((c) => c.group),
		}
	}
};
