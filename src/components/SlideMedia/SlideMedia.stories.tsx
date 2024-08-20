import { Meta, StoryFn } from '@storybook/react';
import React, { useId } from 'react';
import { useCloudinaryAsset, GenerateSourcesProps } from '../../hooks';
import { LinkAsset } from '../Link';
import SlideMedia, { SlideMediaProps } from './SlideMedia';
import { Text } from '../Text';

const asset = {
	id: '1',
	sources: [
		{
			imageUrl:
				'https://images.unsplash.com/photo-1707343848723-bd87dea7b118?q=80&w=1920&auto=format&fit=crop',
		},
	],
	defaultSource: {
		imageUrl:
			'https://images.unsplash.com/photo-1707343848723-bd87dea7b118?q=80&w=375&auto=format&fit=crop',
	},
	credit: 'NEOM',
	videoAltText: 'This is the video atlText',
	videoSource: 'https://www.youtube.com/watch?v=UYvYYGDJ8Ko',
};
const ariaLabel = 'This is an aria-label';
const link: LinkAsset = {
	url: 'https://simpleviewinc.com',
	target: '_blank',
};

export default {
	title: 'System Assets/Slide Media',
	component: SlideMedia,
} as Meta<typeof SlideMedia>;

const Template: StoryFn<typeof SlideMedia> = (
	args: SlideMediaProps,
) => {
	return (
		<div style={{ maxWidth: '375px', overflow: 'hidden' }}>
			<SlideMedia {...args} />
		</div>
	);
};
const MultipleAspectRatiosTemplate: StoryFn<typeof SlideMedia> = () => {
	const id = useId();
	const { generateSources } = useCloudinaryAsset();
	const defaultAspect: [number, number] = [2, 3];
	const imageArgs: GenerateSourcesProps = {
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
	const { defaultSource, sources } = generateSources(imageArgs);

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
	asset,
	link,
	'aria-label': ariaLabel,
	aspectRatio: [3, 2],
	type: 'image',
	hasTripBuilder: false,
	playButtonSize: 'large',
	favBtnPadding: 16,
};

export const WithTripBuilder = Template.bind({});
WithTripBuilder.args = {
	asset,
	link,
	hasTripBuilder: true,
	'aria-label': ariaLabel,
	aspectRatio: [3, 2],
	type: 'image',
	playButtonSize: 'large',
	favBtnPadding: 16,
	favoritesData: {
		type: 'listing',
		id: 123,
	},
};

export const Video = Template.bind({});
Video.args = {
	asset,
	type: 'video',
	link,
	'aria-label': ariaLabel,
	aspectRatio: [3, 2],
	playButtonSize: 'large',
	favBtnPadding: 16,
};

export const WithMultipleAspectRatios =
	MultipleAspectRatiosTemplate.bind({});
