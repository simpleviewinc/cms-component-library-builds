import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import SVImage from './Image';

export default {
	title: 'Image',
	component: SVImage,
} as ComponentMeta<typeof SVImage>;

const Template: ComponentStory<typeof SVImage> = (args) => {
	return <SVImage {...args} />;
};

export const TestImageWithSrc = Template.bind({});
TestImageWithSrc.args = {
	imageSizes: {
		'(min-width: 64em)': '25vw',
		'(min-width: 40em)': '50vw',
		mobile: '100vw',
	},
	alt: 'I heard you like blueberries',
	src: 'https://images.unsplash.com/photo-1672990687937-1e9b3446f678?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1288&q=80',
	width: 640,
	height: 640,
};
