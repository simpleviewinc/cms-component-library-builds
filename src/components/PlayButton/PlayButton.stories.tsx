/* eslint-disable @next/next/no-img-element */

import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import PlayButton, { type PlayButtonProps } from './PlayButton';

const description = `
The \`PlayButton\` component is a button that displays a play
icon. It is used to indicate that a video can be played.

It is a wrapper around the \`<button>\` element, so it accepts
all of the same native props as a button. This means that props
like \`onClick\` are handled natively and without intervention,
with the exception of \`aria-label\` which is passed in as
\`label\` to ensure a sane default.

If a \`variant\` prop is not provided, or an invalid value is
passed in, it will default to \`glassmorphism\`. If the value
is invalid a warning will be logged to the console when
running in development mode.

The examples here show the \`PlayButton\` component over a
random image with a semi-opaque black overlay to
demonstrate how it looks in different scenarios.
`;

export default {
	title: 'System Assests/Play Button',
	component: PlayButton,
	parameters: {
		docs: {
			description: {
				component: description,
			},
		},
	},
} as Meta<typeof PlayButton>;

const width = 500;
const height = 300;

const Template: StoryFn<typeof PlayButton> = (
	args: PlayButtonProps,
) => {
	return (
		<div style={{ position: 'relative', width, height }}>
			<div
				style={{
					position: 'absolute',
					top: 0,
					left: 0,
					width,
					height,
					backgroundColor: '#000',
					opacity: 0.5,
					pointerEvents: 'none',
				}}
			/>
			<img
				width={width}
				height={height}
				alt='Random'
				src={`https://picsum.photos/seed/${Math.random()}/${width}/${height}`}
			/>
			<div
				style={{
					position: 'absolute',
					top: '50%',
					left: '50%',
					transform: 'translate(-50%, -50%)',
				}}
			>
				<PlayButton {...args} />
			</div>
		</div>
	);
};

export const Glassmorphism = Template.bind({});
Glassmorphism.args = {
	variant: 'glassmorphism',
	label: 'Play Video',
};

export const LightOpaque = Template.bind({});
LightOpaque.args = {
	variant: 'light-opaque',
	label: 'Play Video',
};

export const Outline = Template.bind({});
Outline.args = {
	variant: 'outline',
	label: 'Play Video',
};
