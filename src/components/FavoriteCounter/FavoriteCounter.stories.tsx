import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import FavoriteCounter, {
	type FavoriteCounterProps,
} from './FavoriteCounter';

export default {
	title: 'Widgets/Favorite Counter',
	component: FavoriteCounter,
} as Meta<typeof FavoriteCounter>;

const Template: StoryFn<typeof FavoriteCounter> = (
	args: FavoriteCounterProps,
) => {
	return (
		<div
			style={{
				display: 'flex',
				justifyContent: 'end',
				padding: 'var(--space-5)',
				background: 'var(--brand-600)',
			}}
		>
			<FavoriteCounter {...args} />
		</div>
	);
};

export const Default = Template.bind({});
Default.args = {
	numberOfFavorites: 4,
};
