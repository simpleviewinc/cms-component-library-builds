/* eslint-disable react/no-array-index-key */
import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import { slide } from '../../utils/test-data';
import Tile, { TileProps } from './Tile';
import { Panel, PanelColumn } from '../Panel';

export default {
	title: 'Widgets/Tile',
	component: Tile,
} as Meta<typeof Tile>;

const Template: StoryFn<typeof Tile> = (args: TileProps) => {
	return (
		<Panel style={{ maxWidth: '500px' }}>
			<PanelColumn size={12}>
				<Tile {...args} />
			</PanelColumn>
		</Panel>
	);
};

export const Default = Template.bind({});
Default.args = {
	data: slide,
};
