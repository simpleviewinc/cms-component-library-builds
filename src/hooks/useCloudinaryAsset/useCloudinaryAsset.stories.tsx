import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import useCloudinaryAsset, { type UseCloudinaryAssetProps } from './useCloudinaryAsset';
import { Image } from '../../components';

export const Demo: StoryFn<UseCloudinaryAssetProps> = (args) => {
	const { defaultSource, sources } = useCloudinaryAsset(args);
	return <Image sources={sources} defaultSource={defaultSource} />;
};

Demo.args = {
	asset: 'crm/demo/AC-Hotel-Tucson_83EE062C-5056-A36A-09214F65A53BBEA7-83edd0845056a36_83eee651-5056-a36a-09fb5a156056ccc2',
	defaultSize: {
		width: 768,
		aspect: 3 / 2,
	},
	sizes: [
		{
			minScreenWidth: '1024px',
			width: 2160,
			aspect: 21 / 9,
		},
		{
			minScreenWidth: '768px',
			width: 1024,
			aspect: 16 / 9,
		},
	],
	gravity: { x: 50, y: 50 },
};

export default {
	title: 'Hooks/Use Cloudinary Asset',
	component: Demo,
} as Meta<typeof useCloudinaryAsset>;
