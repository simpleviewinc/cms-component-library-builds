import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import TypographyComponent, { TypographyProps } from './Typography';

export default {
	title: 'Universal Styles/Typography',
	component: TypographyComponent,
} as ComponentMeta<typeof TypographyComponent>;

const Template: ComponentStory<typeof TypographyComponent> = (
	args: TypographyProps,
) => {
	return <TypographyComponent {...args} />;
};

export const Typography = Template.bind({});
Typography.args = {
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
