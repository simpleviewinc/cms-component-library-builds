/* eslint-disable @next/next/no-img-element */

import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import PlayButton, { type PlayButtonProps } from './PlayButton';

export default {
	title: 'System Assests/Play Button',
	component: PlayButton,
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
