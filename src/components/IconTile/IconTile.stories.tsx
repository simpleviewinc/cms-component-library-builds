import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import IconTile from './IconTile';
import * as testData from '../../utils/test-data';

export default {
	title: 'Widgets/Icon Tile',
	component: IconTile,
} as Meta<typeof IconTile>;

const Template: StoryFn<typeof IconTile> = (args) => {
	return <IconTile {...args} />;
};

export const Standard = Template.bind({});
Standard.args = {
	data: { ...testData.navItem },
};
