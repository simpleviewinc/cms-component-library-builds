import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Map, { MapProviders, type MapProps } from './Map';

export default {
	title: 'Components/UI/Elements/Map',
	component: Map,
} as ComponentMeta<typeof Map>;

const Template: ComponentStory<typeof Map> = (args: MapProps) => {
	return <Map {...args} />;
};

export const GoogleMaps = Template.bind({});
GoogleMaps.args = {
	provider: MapProviders.google,
};
GoogleMaps.parameters = {
	layout: 'fullscreen',
};
