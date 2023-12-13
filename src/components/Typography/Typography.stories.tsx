import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Typography, { TypographyProps } from './Typography';

export default {
	title: 'Foundations/Typography',
	component: Typography,
} as ComponentMeta<typeof Typography>;

const Template: ComponentStory<typeof Typography> = (
	args: TypographyProps,
) => {
	return <Typography {...args} />;
};

export const Default = Template.bind({});
Default.args = {};