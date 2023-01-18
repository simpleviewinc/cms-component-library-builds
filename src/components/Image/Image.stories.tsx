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
	asset: 'clients/cincy/braxtonbrewco_Instagram_1244_ig_17857517806700348_46da9edd-9c41-47a6-bcbd-e96378989d3e',
	sizes: {
		sources: [
			{
				width: 1440,
				height: 800,
				minScreenWidth: '1024px',
			},
			{
				width: 1024,
				height: 500,
				minScreenWidth: '640px',
			},
		],
		mobile: {
			width: 640,
			height: 400,
		},
	},
	alt: 'tasty pretzies',
};
