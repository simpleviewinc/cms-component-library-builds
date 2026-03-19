/* eslint-disable react/no-array-index-key */
import { Meta, StoryFn } from '@storybook/react-webpack5';
import React from 'react';
import { slide } from '../../utils/test-data';
import Tile, { TileProps } from './Tile';

export default {
	title: 'Widgets/Tile',
	component: Tile,
} as Meta<typeof Tile>;

type TilePropsWithWidth = TileProps & {
	width: number;
};

const Template: StoryFn<TilePropsWithWidth> = (
	args: TilePropsWithWidth,
) => {
	const { width, ...rest } = args;

	return (
		<div
			style={{
				containerType: 'inline-size',
				maxWidth: `${width}px`,
			}}
		>
			<Tile {...rest} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	background: slide.asset.thumbnail,
	title: slide.title,
	link: slide.link,
	width: 500,
};

Default.argTypes = {
	width: {
		control: {
			type: 'number',
			min: 100,
			max: 2000,
			step: 100,
		},
		description:
			'For Storybook testing only and is not a part of the Tile component. Sets the max-width (px) of the parent container.',
	},
};
