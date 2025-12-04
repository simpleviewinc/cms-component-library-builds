import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { faHelicopterSymbol } from '@fortawesome/pro-solid-svg-icons';
import type { ImageType } from '../Image';
import NavigationCallout, {
	type NavigationCalloutProps,
} from './NavigationCallout';
import Icon from '../Icon';

const asset: ImageType = {
	id: 'image-id',
	sources: [
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '400px',
		},
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_600,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '600px',
		},
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_938,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '900px',
		},
	],
	defaultSource: {
		imageUrl:
			'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_938,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
	},
};

const icon: React.FunctionComponentElement<typeof Icon> = (
	<Icon
		def={faHelicopterSymbol}
		widthType='inherit'
		iconSize='custom'
		style={{ fontSize: '5rem', color: 'white' }}
	/>
);

export default {
	title: 'Widgets/Navigation Callout',
	component: NavigationCallout,
} as Meta<typeof NavigationCallout>;

const Template: StoryFn<typeof NavigationCallout> = (
	args: NavigationCalloutProps,
) => {
	return (
		<div style={{ maxWidth: '330.5px', aspectRatio: '660/910' }}>
			<NavigationCallout {...args} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	title: 'Subscribe To Our Newsletter',
	image: asset,
	buttonUrl: 'https://simpleviewinc.com',
	buttonLabel: 'Button label',
	icon,
};
