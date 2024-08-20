import React, { useId } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import SlideMedia from './SlideMedia';
import { useCloudinaryAsset, GenerateSourcesProps } from '../../hooks';
import { Text } from '../Text';

export default {
	title: 'System Assets/Slide Media/Multiple Aspect Ratios',
	component: SlideMedia,
} as Meta<typeof SlideMedia>;

const defaultAspect: [number, number] = [2, 3];

const Template: StoryFn<GenerateSourcesProps> = (
	args: GenerateSourcesProps,
) => {
	const id = useId();
	const { generateSources } = useCloudinaryAsset();
	const { defaultSource, sources } = generateSources(args);

	return (
		<>
			<Text weight='bold'>
				Resize the viewport to see different image ratios.
			</Text>
			<SlideMedia
				style={{
					overflow: 'hidden',
				}}
				asset={{
					id,
					defaultSource,
					sources,
				}}
				type='image'
				aspectRatio={defaultAspect}
			/>
		</>
	);
};

export const Default = Template.bind({});
Default.args = {
	asset: 'crm/demo/unnamed_82D106F1-5056-A36A-098DEBAD3FCE4495-82cf049f5056a36_82d2c2cb-5056-a36a-09d3f91e1d72d2c3',
	defaultSize: {
		width: 768,
		aspect: defaultAspect[0] / defaultAspect[1],
	},
	sizes: [
		{
			minScreenWidth: '1024px',
			width: 2160,
			aspect: 3 / 1,
		},
		{
			minScreenWidth: '768px',
			width: 1024,
			aspect: 16 / 9,
		},
	],
	cloudName: 'simpleview',
	defaultFormat: 'jpg',
	formats: ['avif', 'webp', 'jpg'],
	gravity: { x: 1100, y: 600 },
};
