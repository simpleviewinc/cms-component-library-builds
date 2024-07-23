import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import NavigationCallout, {
	type NavigationCalloutProps,
} from './NavigationCallout';
import Icon from '../Icon';

const asset = {
	sources: [
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_455,q_65,w_330,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '330px',
		},
	],
	defaultSource: {
		imageUrl:
			'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_455,q_65,w_330,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
		width: 330,
		height: 455,
	},
	credits: 'Some credit',
};

const icon = (
	<Icon
		name='helicopter-symbol'
		appearance='solid'
		widthType='inherit'
		iconSize='custom'
		style={{ fontSize: '5rem', color: 'white' }}
	/>
);

const ariaLabel = 'This is an aria-label';

export default {
	title: 'Widgets/Navigation Callout',
	component: NavigationCallout,
} as Meta<typeof NavigationCallout>;

const Template: StoryFn<typeof NavigationCallout> = (
	args: NavigationCalloutProps,
) => {
	return <NavigationCallout {...args} />;
};

export const Default = Template.bind({});
Default.args = {
	title: 'Subscript to our newsletter',
	image: asset,
	buttonUrl: 'https://simpleviewinc.com',
	buttonLabel: 'Button label',
	icon: icon,
};
