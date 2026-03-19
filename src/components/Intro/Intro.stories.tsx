import { Meta, StoryFn } from '@storybook/react-webpack5';
import React from 'react';
import Intro from './Intro';

export default {
	title: 'Widgets/Intro',
	component: Intro,
} as Meta<typeof Intro>;

const title = 'Welcome To Our Destination';
const body = `Just my luck, no ice. Yeah, but John, if The Pirates of the Caribbean breaks down, the pirates don't eat the tourists. Do you have any idea how long it takes those cups to decompose. Yeah, but John, if The Pirates of the Caribbean breaks down, the pirates don't eat the tourists.`;

export const Standard: StoryFn<typeof Intro> = () => {
	return (
		<Intro
			title={title}
			body={body}
			ctaText='Is Button'
			ctaLink={{ url: '/' }}
		/>
	);
};
