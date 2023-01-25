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
			height: '200px',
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

export const Standard = Template.bind({});
Standard.args = {
	cols: { sm: 1, md: 3, lg: 4, xl: 5 },
	gap: 1,
};
