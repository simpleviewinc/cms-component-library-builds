import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import { faPaw } from '@fortawesome/pro-solid-svg-icons';
import { library } from '@fortawesome/fontawesome-svg-core';
import AmenityLabel, { type AmenityLabelProps } from './AmenityLabel';

library.add(faPaw);

export default {
	title: 'System Assets/LEO/Amenity Label',
	component: AmenityLabel,
} as Meta<typeof AmenityLabel>;

const Template: StoryFn<typeof AmenityLabel> = (
	args: AmenityLabelProps,
) => {
	return <AmenityLabel {...args} />;
};

export const WithIcon = Template.bind({});
WithIcon.args = {
	title: 'Amenity Label',
	icon: {
		def: faPaw,
	},
	size: 'sm',
	'aria-label': 'Amenity',
};
WithIcon.argTypes = {
	title: {
		type: { name: 'string', required: true },
	},
	'aria-label': {
		table: {
			defaultValue: { summary: 'Amenity' },
		},
	},
};

export const TextOnly = Template.bind({});
TextOnly.args = {
	title: 'Amenity Label',
	size: 'sm',
	'aria-label': 'Amenity',
};
TextOnly.argTypes = {
	title: {
		type: { name: 'string', required: true },
	},
	'aria-label': {
		table: {
			defaultValue: { summary: 'Amenity' },
		},
	},
};
