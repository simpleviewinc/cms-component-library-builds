import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import { faPaw } from '@fortawesome/pro-solid-svg-icons';
import IconTile, { IconTileProps } from './IconTile';
import * as testData from '../../utils/test-data';

export default {
	title: 'Widgets/Icon Tile',
	component: IconTile,
} as Meta<typeof IconTile>;

type IconTileStoryArgs = IconTileProps & {
	width: number;
};

const Template: StoryFn<IconTileStoryArgs> = (
	args: IconTileStoryArgs,
) => {
	const { width, ...rest } = args;

	return (
		<div
			style={{
				containerType: 'inline-size',
				maxWidth: `${width}px`,
			}}
		>
			<IconTile {...rest} />
		</div>
	);
};

export const Standard = Template.bind({});
Standard.args = {
	data: {
		...testData.navItem,
		icon: faPaw,
	},
	width: 300,
};

Standard.argTypes = {
	width: {
		control: {
			type: 'number',
			min: 100,
			max: 2000,
			step: 100,
		},
		description:
			'For Storybook testing only and is not a part of the Icon Tile compponent. Sets the max-width (px) of the parent container.',
	},
};
