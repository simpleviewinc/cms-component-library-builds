import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';

import Slider from './Slider';

export default {
	title: 'Slider',
	component: Slider,
} as ComponentMeta<typeof Slider>;

/*
function getRandomColor() {
	const letters = '0123456789ABCDEF';
	let color = '#';
	for (let i = 0; i < 6; i++) {
		color += letters[Math.floor(Math.random() * 16)];
	}
	return color;
}
*/

export const Standard: ComponentStory<typeof Slider> = (args) => {
	return (
		<Slider {...args}>
			{[...Array(10)].map((_, i) => (
				<div
					key={Math.random()}
					style={{
						height: '400px',
						backgroundImage: `url(https://picsum.photos/seed/${
							i + 1
						}/1200/1200)`,
						backgroundSize: 'cover',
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
	showDots: true,
	slidesToShow: 3,
	showPreviewSlides: true,
	gap: 12,
	thumbnails: [...Array(10)].map((_, i) => (
		<img
			key={Math.random()}
			style={{
				height: '100px',
				width: '100%',
				objectFit: 'cover',
			}}
			alt={`Slide ${i + 1}`}
			src={`https://picsum.photos/seed/${i + 1}/600/200`}
		/>
	)),
};
