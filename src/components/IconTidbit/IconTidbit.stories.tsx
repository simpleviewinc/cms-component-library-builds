import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import IconTidbit, { type IconTidbitProps } from './IconTidbit';

export default {
	title: 'Widgets/Icon Tidbit',
	component: IconTidbit,
} as Meta<typeof IconTidbit>;

type IconTidbitStoryArgs = IconTidbitProps & {
	width?: number;
};

const Template: StoryFn<IconTidbitStoryArgs> = (
	args: IconTidbitStoryArgs,
) => {
	const { width = 600, ...rest } = args;

	return (
		<div
			style={{
				containerType: 'inline-size',
				maxWidth: `${width}px`,
			}}
		>
			<IconTidbit {...rest} />
		</div>
	);
};

export const Icon = Template.bind({});
Icon.args = {
	icon: {
		name: 'paw',
		appearance: 'solid',
	},
	title: 'Title',
	description: `Eventually, you do plan to have dinosaurs on your dinosaur tour, right? Hey, take a look at the earthlings. Goodbye! Hey, take a look at the earthlings. Goodbye! Jaguar shark! So tell me - does it really exist? They're using our own satellites against us. And the clock is ticking.`,
	heading: 3,
	iconLabel: 'Paw icon',
	link: {
		url: 'https://simpleviewinc.com',
		target: '_blank',
	},
	width: 600,
};

Icon.argTypes = {
	width: {
		control: {
			type: 'number',
			min: 300,
			max: 2000,
			step: 100,
		},
		description:
			'For Storybook testing only and is not a part of the Icon Tidbit compponent. Sets the max-width (px) of the parent container.',
	},
};

export const Numeral = Template.bind({});
Numeral.args = {
	icon: 13,
	title: 'Title',
	description: `Eventually, you do plan to have dinosaurs on your dinosaur tour, right? Hey, take a look at the earthlings. Goodbye! Hey, take a look at the earthlings. Goodbye! Jaguar shark! So tell me - does it really exist? They're using our own satellites against us. And the clock is ticking.`,
	heading: 3,
	iconLabel: 'Number 13',
	link: {
		url: 'https://simpleviewinc.com',
		target: '_blank',
	},
};
