import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import useCloudinaryAsset, { type UseCloudinaryAssetProps } from './useCloudinaryAsset';
import { Image } from '../../components';

export const Demo: StoryFn<UseCloudinaryAssetProps> = (args) => {
	const { defaultSource, sources } = useCloudinaryAsset(args);
	return <Image sources={sources} defaultSource={defaultSource} />;
};

Demo.args = {
	asset: 'crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3',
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
	gravity: { x: 1100, y: 600 },
};

export default {
	title: 'Hooks/Use Cloudinary Asset',
	component: Demo,
} as Meta<typeof useCloudinaryAsset>;
