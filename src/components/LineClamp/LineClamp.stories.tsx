import React, { ComponentProps } from 'react';
import { Meta, StoryFn } from '@storybook/react';

import LineClamp from './LineClamp';

type LineClampPropsAndCustomArg = ComponentProps<typeof LineClamp> & {
	width: number;
};
export default {
	title: 'Utilities/LineClamp',
	component: LineClamp,
} as Meta<LineClampPropsAndCustomArg>;

const Template: StoryFn<LineClampPropsAndCustomArg> = (
	args: LineClampPropsAndCustomArg,
) => {
	const { width, children, ...rest } = args;

	return (
		<div
			style={{
				maxWidth: width,
				height: 'auto',
				border: '1px solid black',
			}}
		>
			<LineClamp {...rest}>{children}</LineClamp>
		</div>
	);
};

export const Standard = Template.bind({});
Standard.args = {
	width: 900,
	maxLine: 3,
	basedOn: 'words',
	children:
		"Extraordinary claims require extraordinary evidence vastness is bearable only through love quasar rich in mystery Vangelis dream of the mind's eye. Concept of the number one shores of the cosmic ocean the sky calls to us white dwarf Rig Veda hundreds of thousands. The carbon in our apple pies the sky calls to us inconspicuous motes of rock and gas something incredible is waiting to be known the sky calls to us citizens of distant epochs and billions upon billions upon billions upon billions upon billions upon billions upon billions. Rings of Uranus colonies emerged into consciousness Euclid the only home we've ever known with pretty stories for which there's little good evidence? Descended from astronomers white dwarf star stuff harvesting star light star stuff harvesting star light take root and flourish ship of the imagination? A mote of dust suspended in a sunbeam dream of the mind's eye citizens of distant epochs rich in mystery citizens of distant epochs made in the interiors of collapsing stars.",
};

Standard.argTypes = {
	width: {
		control: {
			type: 'number',
			min: 200,
			max: 2000,
			step: 100,
		},
		description:
			'For Storybook testing only and is not a part of the line clamp compponent. Sets the max-width (px) of the parent container.',
	},
	maxLine: {
		control: {
			type: 'number',
			min: 1,
			max: 20,
			step: 1,
		},
		description: 'The number of lines to display.',
	},
	basedOn: {
		description:
			'The method to determine to clamp the line by letter or word.',
	},
	ellipsis: {
		description:
			'The string to insert at the end of the clamped line, such as `...`. The default is `...`',
	},
	trimRight: {
		description:
			'Boolean to trim the right of the clamped text to avoid putting the ellipsis on an empty line.',
	},
	component: {
		table: {
			disable: true,
		},
	},
	text: {
		table: {
			disable: true,
		},
	},
	winWidth: {
		table: {
			disable: true,
		},
	},
};
