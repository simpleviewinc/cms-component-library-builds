import React, { ComponentProps } from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import DateComponent, { DateProps } from './DateComponent';

export default {
	title: 'System Assets/Date',
	component: DateComponent,
} as Meta<typeof DateComponent>;

const Template: StoryFn<typeof DateComponent> = (args: DateProps) => {
	return (
		<div
			style={{
				maxWidth: '480px',
				aspectRatio: '2/1',
				minWidth: 'fit-content',
				minHeight: 'fit-content',
			}}
		>
			<DateComponent {...args} />
		</div>
	);
};

export const DateSticker = Template.bind({});
DateSticker.args = {
	date: new Date().toISOString(),
	format: 'MMM d, yyy',
	variant: 'sticker',
	sizeVariant: 'sm',
};

export const PlainDate = Template.bind({});
PlainDate.args = {
	date: new Date().toISOString(),
	format: 'MMM d, yyyy',
	variant: 'inherit',
};

type OutlinedTemplateCustomArg = ComponentProps<
	typeof DateComponent
> & {
	width: number;
	height: number;
};

const OutlinedTemplate: StoryFn<OutlinedTemplateCustomArg> = (
	args: OutlinedTemplateCustomArg,
) => {
	const { height, width, ...rest } = args;
	return (
		<div
			style={{
				width: `${width}px`,
				height: `${height}px`,
				minWidth: 'fit-content',
				minHeight: 'fit-content',
				outline: '1px solid #6941c6',
				borderRadius: '8px',
				overflow: 'clip',
			}}
		>
			<DateComponent {...rest} />
		</div>
	);
};

export const Horizontal = OutlinedTemplate.bind({});
Horizontal.args = {
	date: new Date().toISOString(),
	format: 'MMM d, yy',
	variant: 'stickerHorizontal',
	sizeVariant: 'sm',
	width: 375,
	height: 250,
};

Horizontal.argTypes = {
	width: {
		control: {
			type: 'number',
		},
		description:
			'For Storybook testing only and is not a part of the actual Date component. Sets the `width` (px) of the parent container.',
	},
	height: {
		control: {
			type: 'number',
		},
		description:
			'For Storybook testing only and is not a part of the actual Date component. Sets the `height` (px) of the parent container.',
	},
	sizeVariant: {
		control: {
			type: 'radio',
		},
		options: ['sm', 'md'],
	},
};

Horizontal.parameters = {
	controls: { expanded: true },
};

export const Vertical = OutlinedTemplate.bind({});
Vertical.args = {
	date: new Date().toISOString(),
	format: 'MMM d, yy',
	variant: 'stickerVertical',
	sizeVariant: 'sm',
	width: 375,
	height: 250,
};

Vertical.argTypes = {
	width: {
		control: {
			type: 'number',
		},
		description:
			'For Storybook testing only and is not a part of the Date component. Sets the width (px) of the parent container.',
	},
	height: {
		control: {
			type: 'number',
		},
		description:
			'For Storybook testing only and is not a part of the Date component. Sets the height (px) of the parent container.',
	},
	sizeVariant: {
		control: {
			type: 'radio',
		},
		options: ['sm', 'lg'],
	},
};

Vertical.parameters = {
	controls: { expanded: true },
};
