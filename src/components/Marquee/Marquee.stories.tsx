import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import Marquee, { MarqueeProps } from './Marquee';

export default {
	title: 'Layouts/Modular/Marquee',
	component: Marquee,
} as Meta<typeof Marquee>;

const slideCountMap = {
	variant1: 8,
	variant2: 8,
	variant3: 8,
	variant4: 8,
	variant5: 9,
	variant6: 10,
	variant7: 6,
	variant8: 10,
	billboard1: 1,
	billboard2: 2,
	billboard3: 3,
	billboard4: 4,
	billboard5: 5,
	mosaic1: 3,
	mosaic2: 4,
};
const defaultVariant = 'variant1';

function handleMarqueeItems(num: number) {
	const marqueeItemStyles = [];
	const marqueeBgColor = [
		'royalblue',
		'sandybrown',
		'blueviolet',
		'yellowgreen',
		'purple',
		'orange',
		'teal',
		'pink',
		'magenta',
		'navy',
	];
	for (let i = 0; i < num; i++) {
		const obj = {
			backgroundColor: marqueeBgColor[i % marqueeBgColor.length],
		};
		marqueeItemStyles.push(obj);
	}
	return marqueeItemStyles;
}

const Template: StoryFn<typeof Marquee> = (args: MarqueeProps) => {
	const { variant = defaultVariant } = args;
	const slideCount = variant && slideCountMap[variant];
	return (
		<Marquee {...args}>
			{handleMarqueeItems(slideCount).map((obj) => {
				return (
					<div
						style={obj}
						key={Math.random()}
					/>
				);
			})}
		</Marquee>
	);
};

export const Default = Template.bind({});
Default.args = {};

export const Variant1 = Template.bind({});
Variant1.args = {
	variant: 'variant1',
};

export const Variant2 = Template.bind({});
Variant2.args = {
	variant: 'variant2',
};

export const Variant3 = Template.bind({});
Variant3.args = {
	variant: 'variant3',
};

export const Variant4 = Template.bind({});
Variant4.args = {
	variant: 'variant4',
};

export const Variant5 = Template.bind({});
Variant5.args = {
	variant: 'variant5',
};

export const Variant6 = Template.bind({});
Variant6.args = {
	variant: 'variant6',
};

export const Variant7 = Template.bind({});
Variant7.args = {
	variant: 'variant7',
};

export const Variant8 = Template.bind({});
Variant8.args = {
	variant: 'variant8',
};

export const Billboard1 = Template.bind({});
Billboard1.args = {
	variant: 'billboard1',
};

export const Billboard2 = Template.bind({});
Billboard2.args = {
	variant: 'billboard2',
};

export const Billboard3 = Template.bind({});
Billboard3.args = {
	variant: 'billboard3',
};

export const Billboard4 = Template.bind({});
Billboard4.args = {
	variant: 'billboard4',
};

export const Billboard5 = Template.bind({});
Billboard5.args = {
	variant: 'billboard5',
};

export const Mosaic1 = Template.bind({});
Mosaic1.args = {
	variant: 'mosaic1',
};

export const Mosaic2 = Template.bind({});
Mosaic2.args = {
	variant: 'mosaic2',
};
