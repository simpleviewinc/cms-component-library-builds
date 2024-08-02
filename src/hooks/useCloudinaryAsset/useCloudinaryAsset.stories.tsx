import React from 'react';
import { ArgTypes, Meta, StoryFn } from '@storybook/react';
import useCloudinaryAsset, {
	type GenerateSourcesProps,
} from './useCloudinaryAsset';
import Image from '../../components/Image';

// NOTE: Docs are written here as they are not pulled in automatically from hooks.

const description = `
Returns the an object with the function \`generateSources\` that generates a \`defaultSource\` object and a \`sources\` array for use in the \`<Image />\` component from a Cloudinary asset ID or URL.
`;

const argTypes: Partial<ArgTypes<GenerateSourcesProps>> = {
	asset: {
		type: { name: 'string', required: true },
		description:
			'Cloudinary public ID or absolute image URL (works ONLY with Cloudinary URLs)',
	},
	defaultSize: {
		type: { name: 'object', required: true, value: {} },
		description: 'Default size of image',
	},
	sizes: {
		description: 'Responsive image sizes for each breakpoint',
	},
	cloudName: {
		description: 'Cloudinary cloud name',
		table: {
			defaultValue: {
				summary: 'simpleview',
			},
		},
	},
	defaultFormat: {
		description:
			'Format for the default source, one of `avif`, `webp`, `jpg`, `png`, `gif`.',
		options: ['avif', 'webp', 'jpg', 'png', 'gif'],
		control: {
			type: 'inline-radio',
		},
		table: {
			defaultValue: {
				summary: 'jpg',
			},
		},
	},
	formats: {
		description:
			'Image formats to generate for each source. Can be any combination of `avif`, `webp`, `jpg`, `png`, `gif`.',
		options: ['avif', 'webp', 'jpg', 'png', 'gif'],
		control: {
			type: 'check',
		},
		table: {
			defaultValue: {
				summary: ['avif', 'webp', 'jpg'],
			},
		},
	},
	gravity: {
		description:
			'Gravity sets the center of the image for cropping',
	},
};

export const Demo: StoryFn<GenerateSourcesProps> = (args) => {
	const { generateSources } = useCloudinaryAsset();
	const { defaultSource, sources } = generateSources(args);

	return (
		<Image
			id='demo'
			sources={sources}
			defaultSource={defaultSource}
		/>
	);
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
	cloudName: 'simpleview',
	defaultFormat: 'jpg',
	formats: ['avif', 'webp', 'jpg'],
	gravity: { x: 1100, y: 600 },
};

Demo.argTypes = argTypes;

Demo.parameters = {
	docs: {
		description: {
			story: description,
		},
		source: {
			type: 'code',
		},
	},
};

export default {
	title: 'Hooks/Use Cloudinary Asset',
	component: Demo,
} as Meta<typeof Demo>;
