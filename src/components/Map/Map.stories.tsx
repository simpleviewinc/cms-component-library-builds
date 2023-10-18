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
	centerPoint: { lat: 32.2540, long: -110.9742 },
	zoom: 10,
	pois: [
		{
			id: '1',
			title: 'Simpleview',
			description: 'Simpleview HQ',
			loc: {
				lat: 32.369251,
				long: -110.967392,
			}
		},
		{
			id: '2',
			title: 'Visit Tucson',
			description: 'Visit Tucson Administation Office',
			loc: {
				lat: 32.222760,
				long: -110.972970,
			}
		},
	]
};
GoogleMaps.parameters = {
	layout: 'fullscreen',
};
