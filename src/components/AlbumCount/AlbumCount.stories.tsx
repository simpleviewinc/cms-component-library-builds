import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import { faCamera } from '@fortawesome/pro-solid-svg-icons';
import AlbumCount, { type AlbumCountProps } from './AlbumCount';
import Sticker from '../Sticker';

export default {
	title: 'System Assets/AlbumCount',
	component: AlbumCount,
} as Meta<typeof AlbumCount>;

const Template: StoryFn<typeof AlbumCount> = (
	args: AlbumCountProps,
) => {
	return <AlbumCount {...args} />;
};

export const WithStickerAsChild = Template.bind({});
WithStickerAsChild.args = {
	albumCount: 52,
	children: (count: number) => (
		<Sticker
			aria-hidden='true'
			startIcon={{
				def: faCamera,
			}}
			colorVariant='dark'
			size='large'
			title={String(count)}
		/>
	),
};
