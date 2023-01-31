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

const numSlides = 8;
const colors = [...Array(numSlides)].map(() => getRandomColor());

export const Standard: ComponentStory<typeof Slider> = (args) => {
	return (
		<Slider {...args}>
			{[...Array(numSlides)].map((_, i) => (
				<div
					key={Math.random()}
					style={{
						height: '400px',
						backgroundColor: colors[i],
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
	slidesPerView: 1,
	spaceBetween: 8,
	breakpoints: {
		600: {
			slidesPerView: 2,
		},
		900: {
			slidesPerView: 3,
		},
	},
};

export const Preview: ComponentStory<typeof Slider> = (args) => {
	return (
		<Slider {...args}>
			{[...Array(numSlides)].map((_, i) => (
				<div
					key={Math.random()}
					style={{
						height: '400px',
						backgroundColor: colors[i],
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
Preview.args = {
	slidesPerView: 1.333,
	spaceBetween: 8,
	breakpoints: {
		600: {
			slidesPerView: 2.333,
		},
		900: {
			slidesPerView: 3.333,
		},
	},
};

export const Dots: ComponentStory<typeof Slider> = (args) => {
	return (
		<Slider {...args}>
			{[...Array(numSlides)].map((_, i) => (
				<div
					key={Math.random()}
					style={{
						height: '400px',
						backgroundColor: colors[i],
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
Dots.args = {
	showDots: true,
	slidesPerView: 1,
	spaceBetween: 8,
	breakpoints: {
		600: {
			slidesPerView: 2,
		},
		900: {
			slidesPerView: 3,
		},
	},
};

export const Thumbnails: ComponentStory<typeof Slider> = (args) => {
	return (
		<Slider {...args}>
			{[...Array(numSlides)].map((_, i) => (
				<div
					key={Math.random()}
					style={{
						height: '400px',
						backgroundColor: colors[i],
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
Thumbnails.args = {
	showDots: true,
	slidesPerView: 2,
	spaceBetween: 8,
	breakpoints: {
		600: {
			slidesPerView: 4,
		},
		900: {
			slidesPerView: 6,
		},
	},
	thumbnails: [...Array(numSlides)].map((_, i) => (
		<div
			key={Math.random()}
			style={{
				height: '100px',
				width: '100%',
				backgroundColor: colors[i],
			}}
		/>
	)),
};
