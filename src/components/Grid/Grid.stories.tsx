import { Meta, StoryFn } from '@storybook/react-webpack5';
import React from 'react';

import Grid from './Grid';

export default {
	title: 'Layouts/Modular/Grid',
	component: Grid,
} as Meta<typeof Grid>;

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

const Template: StoryFn<typeof Grid> = (args) => {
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
Default.args = {};

export const Breakpoints = Template.bind({});
Breakpoints.args = {
	cols: { xs: 1, sm: 2, md: 3, lg: 4, xl: 5 },
};

export const Number = Template.bind({});
Number.args = {
	cols: 4,
};

export const Auto = Template.bind({});
Auto.args = {
	cols: 'auto',
	style: {
		maxWidth: '70%',
		margin: '0 auto',
	},
};
