import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Typography, { TypographyProps } from './Typography';

export default {
	title: 'Universal Styles/Typography',
	component: Typography,
} as ComponentMeta<typeof Typography>;

const Template: ComponentStory<typeof Typography> = (
	args: TypographyProps,
) => {
	return <Typography {...args} />;
};

export const Default = Template.bind({});
Default.args = {
	font: 'font-brand-body',
	weights: [
		{
			name: 'regular',
			value: 400,
		},
		{
			name: 'medium',
			value: 500,
		},
		{
			name: 'semibold',
			value: 600,
		},
		{
			name: 'bold',
			value: 700,
		},
	],
	sizes: {
		display: ['2xl', 'xl', 'lg', 'md', 'sm', 'xs'],
		text: ['xl', 'lg', 'md', 'sm', 'xs', 'tiny'],
		body: ['xl', 'lg', 'md', 'sm', 'xs', 'tiny'],
	},
};

export const CustomParameters = Template.bind({});
CustomParameters.args = {
	font: 'font-brand-accent',
	weights: [
		{
			name: 'regular',
			value: 400,
		},
		{
			name: 'bold',
			value: 700,
		},
	],
	sizes: {
		display: ['lg', 'md', 'sm'],
		text: ['lg', 'md', 'sm'],
		body: ['lg', 'md', 'sm'],
	},
};
