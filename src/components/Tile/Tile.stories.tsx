/* eslint-disable react/no-array-index-key */
import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import { slide, video } from '../../utils/test-data';
import Tile, { TileProps, TileWidths } from './Tile';
import { Panel, PanelColumn, PanelColumnProps } from '../Panel';

export default {
	title: 'Components/Molecules/Tile',
	component: Tile,
} as ComponentMeta<typeof Tile>;

const Template: ComponentStory<typeof Tile> = ({
	data,
	width,
	heading = 2,
	...otherProps
}: TileProps) => {
	const columns: {
		[Property in keyof typeof TileWidths]: number;
	} = {
		quarter: 4,
		third: 3,
		half: 2,
		full: 1,
	};
	const columnSize: {
		[Property in keyof typeof TileWidths]: PanelColumnProps['size'];
	} = {
		quarter: 3,
		third: 4,
		half: 6,
		full: 12,
	};

	return (
		<Panel>
			{[...new Array(columns[width])].map((_, index) => {
				return (
					<PanelColumn
						key={`panel-col-${index}`}
						size={columnSize[width]}
					>
						<Tile
							data={data}
							width={width}
							heading={heading}
							{...otherProps}
						/>
					</PanelColumn>
				);
			})}
		</Panel>
	);
};

export const FullWidth = Template.bind({});
FullWidth.args = {
	data: slide,
	width: 'full',
};

export const HalfWidth = Template.bind({});
HalfWidth.args = {
	data: slide,
	width: 'half',
};

export const ThirdWidth = Template.bind({});
ThirdWidth.args = {
	data: slide,
	width: 'third',
};

export const QuarterWidth = Template.bind({});
QuarterWidth.args = {
	data: slide,
	width: 'quarter',
};

export const Video = Template.bind({});
Video.args = {
	data: video,
	width: 'half',
};
