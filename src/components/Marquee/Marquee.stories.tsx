import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import Marquee, { MarqueeProps } from './Marquee';

export default {
	title: 'Components/Structure/Layouts/Marquee',
	component: Marquee,
} as ComponentMeta<typeof Marquee>;

const slideCountMap = {
	variant1: 8,
	variant2: 8,
	variant3: 8,
	variant4: 8,
	variant5: 9,
	variant6: 10,
	variant7: 6,
	variant8: 10,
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

const Template: ComponentStory<typeof Marquee> = (
	args: MarqueeProps,
) => {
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
