/* eslint-disable react/no-array-index-key */
import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import { slide, video } from '../../utils/test-data';
import Tile from './Tile';
import { Panel, PanelColumn } from '../Panel';

export default {
	title: 'Widgets/Tile',
	component: Tile,
} as Meta<typeof Tile>;

export const FullWidth: StoryFn<typeof Tile> = (args) => {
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

export const HalfWidth: StoryFn<typeof Tile> = (args) => {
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

export const ThirdWidth: StoryFn<typeof Tile> = (args) => {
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

export const QuarterWidth: StoryFn<typeof Tile> = (args) => {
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

export const Video: StoryFn<typeof Tile> = (args) => {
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
