import { Meta, StoryFn } from '@storybook/react';
import React, { useId } from 'react';
import { LinkAsset } from '../Link';
import SlideMedia, { SlideMediaProps } from './SlideMedia';
import { useCloudinaryAsset, GenerateSourcesProps } from '../../hooks';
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

const MultipleAspectRatiosTemplate: StoryFn<typeof SlideMedia> = (
	args: SlideMediaProps,
) => {
	const id = useId();
	const { generateSources } = useCloudinaryAsset();
	const {
		asset: templateAsset,
		aspectRatio = [2, 3],
		type = 'image',
	} = args;
	const orderedSources = templateAsset.sources?.sort((a, b) => {
		const screenWidthA = a.minScreenWidth
			? parseInt(a.minScreenWidth, 10)
			: 0;
		const screenWidthB = b.minScreenWidth
			? parseInt(b.minScreenWidth, 10)
			: 0;

		if (screenWidthA < screenWidthB) return -1;
		if (screenWidthA > screenWidthB) return 1;
		return 0;
	});
	const imageArgs: GenerateSourcesProps = {
		asset: templateAsset.defaultSource.imageUrl,
		defaultSize: {
			width: templateAsset.defaultSource.width || 768,
			aspect: aspectRatio[0] / aspectRatio[1],
		},
		sizes: orderedSources
			? (orderedSources.map((src, index) => ({
					minScreenWidth: src.minScreenWidth,
					width: src.width,
					aspect: (() => {
						if (src.width && src.height)
							return src.width / src.height;
						if (index === 0) return 3 / 1;
						return 16 / 9;
					})(),
			  })) as GenerateSourcesProps['sizes'])
			: [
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
				type={type}
				aspectRatio={aspectRatio}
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
MultipleAspectRatiosTemplate.args = {
	asset: {
		id: asset.id,
		defaultSource: {
			imageUrl: asset.defaultSource.imageUrl,
			width: 768,
		},
		sources: [
			{
				imageUrl: asset.defaultSource.imageUrl,
				minScreenWidth: '1024px',
				width: 2160,
				height: 720,
			},
			{
				imageUrl: asset.defaultSource.imageUrl,
				minScreenWidth: '768px',
				width: 1024,
				height: 576,
			},
		],
	},
};
