/* eslint-disable @next/next/no-img-element */

import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import PlayButton, { type PlayButtonProps } from './PlayButton';

export default {
	title: 'System Assets/Play Button',
	component: PlayButton,
} as Meta<typeof PlayButton>;

const width = 500;
const height = 300;

const Template: StoryFn<typeof PlayButton> = (
	args: PlayButtonProps,
) => {
	const { size } = args;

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
				src={`https://picsum.photos/seed/${size}/${width}/${height}`}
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

export const Large = Template.bind({});
Large.args = {
	size: 'large',
	label: 'Play Video',
};

export const Medium = Template.bind({});
Medium.args = {
	size: 'medium',
	label: 'Play Video',
};
