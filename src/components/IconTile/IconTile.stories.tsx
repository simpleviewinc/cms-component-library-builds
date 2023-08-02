import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import IconTile from './IconTile';
import * as testData from '../../utils/test-data';

export default {
	title: 'Components/UI/Patterns/IconTile',
	component: IconTile,
} as ComponentMeta<typeof IconTile>;

const Template: ComponentStory<typeof IconTile> = (args) => {
	return <IconTile {...args} />;
};

export const Standard = Template.bind({});
Standard.args = {
	data: { ...testData.navItem },
};
