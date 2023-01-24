import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';

import Slider from './Slider';

export default {
	title: 'Slider',
	component: Slider,
} as ComponentMeta<typeof Slider>;

function getRandomColor() {
	const letters = '0123456789ABCDEF';
	let color = '#';
	for (let i = 0; i < 6; i++) {
		color += letters[Math.floor(Math.random() * 16)];
	}
	return color;
}

export const Standard: ComponentStory<typeof Slider> = (args) => {
	return (
		<Slider {...args}>
			{[...Array(10)].map((_, i) => (
				<div
					key={Math.random()}
					style={{
						height: '200px',
						background: getRandomColor(),
						color: '#fff',
						textShadow: '0 0 2px #000',
						display: 'flex',
						justifyContent: 'center',
						alignItems: 'center',
					}}
				>
					Slide {i + 1}
				</div>
			))}
		</Slider>
	);
};
Standard.args = {
	showDots: false,
};
