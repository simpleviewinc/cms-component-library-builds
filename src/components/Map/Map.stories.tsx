import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Map, { type MapProps } from './Map';

export default {
	title: 'Components/UI/Elements/Map',
	component: Map,
} as ComponentMeta<typeof Map>;

const Template: ComponentStory<typeof Map> = (args: MapProps) => {
	return (
		<div
			style={
				{
					maxWidth: '1162px',
					containerType: 'inline-size',
				} as React.CSSProperties
			}
		>
			<Map {...args} />
		</div>
	);
};

export const WithoutProvider = Template.bind({});
WithoutProvider.args = {};
