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
	defaultSelectedPOI: '1',
	pois: [
		{
			id: '1',
			title: 'Simpleview',
			description: 'Simpleview HQ',
			link: {
				url: 'https://simpleviewinc.com',
				target: '_blank',
			},
			loc: {
				lat: 32.369251,
				long: -110.967392,
			},
		},
		{
			id: '2',
			title: 'Visit Tucson',
			description: 'Visit Tucson Administation Office',
			link: {
				url: 'https://www.visittucson.org',
				target: '_blank',
			},
			loc: {
				lat: 32.22276,
				long: -110.97297,
			},
		},
	],
};
GoogleMaps.parameters = {
	layout: 'fullscreen',
};
