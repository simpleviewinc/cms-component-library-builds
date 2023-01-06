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
	src: '/sample-photo.jpg',
	width: 640,
	height: 640,
};
