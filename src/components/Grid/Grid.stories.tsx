import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';

import Grid from './Grid';

export default {
	title: 'Grid',
	component: Grid,
} as ComponentMeta<typeof Grid>;

function handleGridItems(num: number) {
	const gridItemStyles = [];
	const gridBgColor = ['red', 'green', 'blue'];
	for (let i = 0; i < num; i++) {
		const obj = {
			width: '100%',
			minWidth: '200px',
			height: '200px',
			minHeight: '100%',
			backgroundColor: gridBgColor[i % gridBgColor.length],
		};
		gridItemStyles.push(obj);
	}
	return gridItemStyles;
}

const Template: ComponentStory<typeof Grid> = (args) => {
	return (
		<Grid {...args}>
			{handleGridItems(12).map((obj) => {
				return (
					<div
						style={obj}
						key={Math.random()}
					/>
				);
			})}
		</Grid>
	);
};

export const Default = Template.bind({});
Default.args = {
	gap: 10,
	as: 'div',
};
