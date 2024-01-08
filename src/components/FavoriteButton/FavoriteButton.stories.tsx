import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import FavoriteButton, {
	type FavoriteButtonProps,
} from './FavoriteButton';

export default {
	title: 'System Assets/Favorite Button',
	component: FavoriteButton,
} as Meta<typeof FavoriteButton>;

const Template: StoryFn<typeof FavoriteButton> = (
	args: FavoriteButtonProps,
) => {
	return <FavoriteButton {...args} />;
};

export const Default = Template.bind({});
Default.args = {
	isFavorite: false,
};
