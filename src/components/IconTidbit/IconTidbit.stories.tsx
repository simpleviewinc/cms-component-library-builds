import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { faPaw } from '@fortawesome/pro-solid-svg-icons';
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
	data: {
		...testData.slide,
		icon: { def: faPaw },
	},
	listingsCategoryMap: testData.listingsCategoryMap,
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
	data: { ...testData.slide, icon: 13 },
	listingsCategoryMap: testData.listingsCategoryMap,
	heading: 3,
};

export const Nav = Template.bind({});
Nav.args = {
	data: {
		...testData.navItem,
		icon: { name: 'home', appearance: 'solid' },
	},
	listingsCategoryMap: testData.listingsCategoryMap,
	heading: 3,
};
