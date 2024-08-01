import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import type { ImageType } from '../Image';
import NavigationCallout, {
	type NavigationCalloutProps,
} from './NavigationCallout';
import Icon, { type IconProps } from '../Icon';

const asset: ImageType = {
	id: 'image-id',
	sources: [
		{
			imageUrl:
				'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
			minScreenWidth: '330px',
		},
	],
	defaultSource: {
		imageUrl:
			'https://assets.simpleviewinc.com/simpleview/image/upload/c_fill,f_avif,g_xy_center,h_550,q_65,w_400,x_3096,y_2146/v1/clients/columbia/138_3_10613_jpeg_03f8d16c-cabe-4bd5-93b6-42feb248bbf7.jpg',
	},
};

const icon: React.FunctionComponentElement<typeof Icon> = (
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
	return (
		<div style={{ width: '330px' }}>
			<NavigationCallout {...args} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	title: 'Subscript to our newsletter',
	image: asset,
	buttonUrl: 'https://simpleviewinc.com',
	buttonLabel: 'Button label',
	icon,
};

const SizeToFit: StoryFn<typeof NavigationCallout> = (
	args: NavigationCalloutProps,
) => {
	return (
		<div style={{ display: 'flex', gap: '20px' }}>
			<div style={{ width: '193px', height: '300px' }}>
				<NavigationCallout {...args} />
			</div>
			<div style={{ width: '300px', height: '498px' }}>
				<NavigationCallout {...args} />
			</div>
			<div style={{ width: '330px', height: '455px' }}>
				<NavigationCallout {...args} />
			</div>
		</div>
	);
};

export const TakeUpFullWidth = SizeToFit.bind({});
TakeUpFullWidth.args = {
	title: 'Subscript to our newsletter',
	image: asset,
	buttonUrl: 'https://simpleviewinc.com',
	buttonLabel: 'Button label',
	icon,
};
