import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import { faPaw, faHome } from '@fortawesome/pro-solid-svg-icons';
import IconTidbit, { type IconTidbitProps } from './IconTidbit';
import * as testData from '../../utils/test-data';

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
	...testData.slide,
	icon: faPaw,
	heading: 3,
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
			'For Storybook testing only and is not a part of the Icon Tidbit component. Sets the max-width (px) of the parent container.',
	},
};

export const Numeral = Template.bind({});
Numeral.args = {
	...testData.slide,
	icon: 13,
	heading: 3,
};

export const Nav = Template.bind({});
Nav.args = {
	...testData.navItem,
	description: undefined,
	icon: faHome,
	heading: 3,
};
