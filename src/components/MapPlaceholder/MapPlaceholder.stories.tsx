import React from 'react';
import { faLocationDot } from '@fortawesome/pro-solid-svg-icons';
import { Meta, StoryFn } from '@storybook/react';
import MapPlaceholderComponent, {
	type MapPlaceholderProps,
} from './MapPlaceholder';
import Map, { MapProviders } from '../Map/Map';
import { listingsCategoryMapping } from '../../utils/test-data/LEO/ListingTestData';

export default {
	title: 'Widgets/Map/Placeholder',
	component: MapPlaceholderComponent,
} as Meta<typeof MapPlaceholderComponent>;

const Template: StoryFn<typeof MapPlaceholderComponent> = (
	args: MapPlaceholderProps,
) => {
	return (
		<div style={{ maxWidth: 626 }}>
			<MapPlaceholderComponent {...args}>
				<Map
					listingsCategoryMap={listingsCategoryMapping}
					provider={MapProviders.google}
				/>
			</MapPlaceholderComponent>
		</div>
	);
};

export const MapPlaceholder = Template.bind({});
MapPlaceholder.args = {
	placeholderImage: {
		id: 'placeholder',
		altText: 'Map Placeholder',
		defaultSource: {
			imageUrl:
				'https://images.unsplash.com/photo-1478860409698-8707f313ee8b?q=80&h=980&auto=format&fit=crop',
			width: 626,
			height: 980,
		},
	},
	aspectRatio: [626, 980],
	buttonText: 'View Map',
	size: 'xlarge',
	variant: 'primary',
	startIcon: {
		def: faLocationDot,
	},
};
MapPlaceholder.argTypes = {
	children: {
		table: {
			disable: true,
		},
	},
};
