import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import ImageBox, { type ImageBoxProps } from './ImageBox';
import { image } from '../../utils/test-data/Widgets/image';

export default {
	title: 'Widgets/Image Box',
	component: ImageBox,
} as Meta<typeof ImageBox>;

const Template: StoryFn<typeof ImageBox> = (args: ImageBoxProps) => {
	return <ImageBox {...args} />;
};

export const Default = Template.bind({});
Default.args = {
	image,
	caption: `Yeah, but your scientists were so preoccupied with whether or not they could, they didn't stop to think if they should. Yeah, but John, if The Pirates of the Caribbean breaks down, the pirates don't eat the tourists. Life finds a way. They're using our own satellites against us. And the clock is ticking.`,
};
