import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import FavoriteButton, {
	type FavoriteButtonProps,
} from './FavoriteButton';

export default {
	title: 'UI Controls/Favorite Button',
	component: FavoriteButton,
} as Meta<typeof FavoriteButton>;

const Template: StoryFn<typeof FavoriteButton> = (
	args: FavoriteButtonProps,
) => {
	return <FavoriteButton {...args} />;
};

export const Default = Template.bind({});
Default.args = {
	favoritesData: {
		type: 'listing',
		id: '100',
	},
	'aria-label': '',
};
Default.argTypes = {
	'aria-label': {
		description: 'The aria-label for the button',
		table: {
			type: {
				summary: 'string',
			},
			defaultValue: {
				summary:
					'"Add to favorites" or "Remove from favorites", based on the `isFavorite` prop',
			},
		},
	},
};

export const Light = Template.bind({});
Light.args = {
	favoritesData: {
		type: 'listing',
		id: '100',
	},
	buttonStyle: 'light',
};
