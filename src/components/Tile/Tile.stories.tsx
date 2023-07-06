/* eslint-disable react/no-array-index-key */
import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import { slide, video } from '../../utils/test-data';
import Tile from './Tile';
import { Panel, PanelColumn } from '../Panel';

export default {
	title: 'Components/UI/Patterns/Tile',
	component: Tile,
} as ComponentMeta<typeof Tile>;

export const FullWidth: ComponentStory<typeof Tile> = (args) => {
	return (
		<Panel>
			<PanelColumn size={12}>
				<Tile {...args} />
			</PanelColumn>
		</Panel>
	);
};
FullWidth.args = {
	data: slide,
};

export const HalfWidth: ComponentStory<typeof Tile> = (args) => {
	return (
		<Panel>
			<PanelColumn size={6}>
				<Tile {...args} />
			</PanelColumn>
			<PanelColumn size={6}>
				<Tile {...args} />
			</PanelColumn>
		</Panel>
	);
};
HalfWidth.args = {
	data: slide,
};

export const ThirdWidth: ComponentStory<typeof Tile> = (args) => {
	return (
		<Panel>
			<PanelColumn size={4}>
				<Tile {...args} />
			</PanelColumn>
			<PanelColumn size={4}>
				<Tile {...args} />
			</PanelColumn>
			<PanelColumn size={4}>
				<Tile {...args} />
			</PanelColumn>
		</Panel>
	);
};
ThirdWidth.args = {
	data: slide,
};

export const QuarterWidth: ComponentStory<typeof Tile> = (args) => {
	return (
		<Panel>
			<PanelColumn size={3}>
				<Tile {...args} />
			</PanelColumn>
			<PanelColumn size={3}>
				<Tile {...args} />
			</PanelColumn>
			<PanelColumn size={3}>
				<Tile {...args} />
			</PanelColumn>
			<PanelColumn size={3}>
				<Tile {...args} />
			</PanelColumn>
		</Panel>
	);
};
QuarterWidth.args = {
	data: slide,
};

export const Video: ComponentStory<typeof Tile> = (args) => {
	return (
		<Panel>
			<PanelColumn size={6}>
				<Tile {...args} />
			</PanelColumn>
			<PanelColumn size={6}>
				<Tile {...args} />
			</PanelColumn>
		</Panel>
	);
};
Video.args = {
	data: video,
};
