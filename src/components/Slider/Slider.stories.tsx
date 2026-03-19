import { Meta, StoryFn } from '@storybook/react-webpack5';
import React from 'react';

import Slider from './Slider';

export default {
	title: 'Widgets/Slider',
	component: Slider,
} as Meta<typeof Slider>;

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

export const Standard: StoryFn<typeof Slider> = (args) => {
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
	spaceBetween: 8,
	slidesPerView: {
		default: 1,
		breakpoints: {
			600: {
				slidesPerView: 2,
			},
			900: {
				slidesPerView: 3,
			},
		},
	},
};

export const Preview: StoryFn<typeof Slider> = (args) => {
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
	slidesPerView: {
		default: 1.333,
		breakpoints: {
			600: {
				slidesPerView: 2.333,
			},
			900: {
				slidesPerView: 3.333,
			},
		},
	},
	spaceBetween: 8,
};

export const PreviewCentered: StoryFn<typeof Slider> = (args) => {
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
PreviewCentered.args = {
	centeredSlides: true,
	slidesPerView: {
		default: 1.333,
		breakpoints: {
			600: {
				slidesPerView: 2.333,
			},
			900: {
				slidesPerView: 3.333,
			},
		},
	},
	spaceBetween: 8,
};

export const Dots: StoryFn<typeof Slider> = (args) => {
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
	spaceBetween: 8,
	slidesPerView: {
		default: 1,
		breakpoints: {
			600: {
				slidesPerView: 2,
			},
			900: {
				slidesPerView: 3,
			},
		},
	},
};

export const Thumbnails: StoryFn<typeof Slider> = (args) => {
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
	spaceBetween: 8,
	slidesPerView: {
		default: 1,
		breakpoints: {
			600: {
				slidesPerView: 2,
			},
			900: {
				slidesPerView: 3,
			},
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
