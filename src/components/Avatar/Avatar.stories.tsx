import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import { faCat } from '@fortawesome/pro-solid-svg-icons';
import Avatar, {
	type AvatarProps,
	AvatarSizes,
	type AvatarSizeOption,
} from './Avatar';
import { image } from '../../utils/test-data/Widgets/image';
import WidgetImageType from '../../types/Widgets/ImageType';
import { MediaType } from '../../types/shared';
import {
	generateSources,
	type GenerateSourcesProps,
} from '../../hooks';

export default {
	title: 'System Assets/Avatar',
	component: Avatar,
	excludeStories: ['transformWidgetImagetoMediaType'],
} as Meta<typeof Avatar>;

/**
 * Transforms a WidgetImageType to MediaType with Cloudinary sources.
 * This is a regular function that can be used inline in story args.
 */
// eslint-disable-next-line storybook/prefer-pascal-case
export const transformWidgetImagetoMediaType = (
	data: WidgetImageType,
	avatarSize: AvatarSizeOption = 'md',
	customSize?: number,
): MediaType => {
	const avatarWidth =
		avatarSize === 'custom'
			? Number(customSize)
			: Number(AvatarSizes[avatarSize]);

	const generateSourcesArgs: GenerateSourcesProps = {
		asset:
			data.resource_raw.public_id ||
			data.resource_raw.secure_url ||
			'',
		defaultSize: {
			width: avatarWidth * 16,
			aspect: 1 / 1,
		},
		defaultFormat: data.resource_raw.format || 'jpg',
		gravity: data.focal_point,
	};

	const { defaultSource, sources } = generateSources(
		generateSourcesArgs,
	);

	return {
		defaultSource,
		sources,
		altText: data.alt_text,
		id: data._id,
		type: 'image',
	};
};

const Template: StoryFn<typeof Avatar> = (args: AvatarProps) => {
	return <Avatar {...args} />;
};

const defaultSVG = (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='28'
		height='28'
		viewBox='0 0 28 28'
		fill='none'
	>
		<path
			d='M23.3334 24.5C23.3334 22.8718 23.3334 22.0578 23.1325 21.3953C22.68 19.9039 21.5129 18.7367 20.0214 18.2843C19.359 18.0833 18.5449 18.0833 16.9167 18.0833H11.0834C9.45526 18.0833 8.64118 18.0833 7.97875 18.2843C6.48728 18.7367 5.32013 19.9039 4.86769 21.3953C4.66675 22.0578 4.66675 22.8718 4.66675 24.5M19.2501 8.75C19.2501 11.6495 16.8996 14 14.0001 14C11.1006 14 8.75008 11.6495 8.75008 8.75C8.75008 5.85051 11.1006 3.5 14.0001 3.5C16.8996 3.5 19.2501 5.85051 19.2501 8.75Z'
			stroke='#475467'
			strokeWidth='2.33333'
			strokeLinecap='round'
			strokeLinejoin='round'
		/>
	</svg>
);

export const Default = Template.bind({});
Default.args = {
	avatarAsset: defaultSVG,
	avatarSize: 'xl',
	avatarDefaultAsset: defaultSVG,
	'aria-label': 'Avatar',
	avatarLink: { url: '/profile', target: '_blank' },
};

export const Image = Template.bind({});
Image.args = {
	avatarAsset: transformWidgetImagetoMediaType(image, '2xl'),
	avatarSize: '2xl',
	avatarDefaultAsset: defaultSVG,
	'aria-label': 'Avatar',
	avatarLink: { url: '/profile', target: '_blank' },
};

export const Icon = Template.bind({});
Icon.args = {
	avatarAsset: { def: faCat },
	avatarSize: 'lg',
	avatarDefaultAsset: defaultSVG,
	'aria-label': 'Avatar',
	avatarLink: { url: '/profile', target: '_blank' },
};
