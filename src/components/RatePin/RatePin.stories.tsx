import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import RatePin, { type RatePinProps } from './RatePin';

export default {
    title: 'System Assets/Rate Pin',
    component: RatePin,
} as Meta<typeof RatePin>;

const Template: StoryFn<typeof RatePin> = (
    args: RatePinProps,
) => {
    return <RatePin {...args} />;
};

export const Default = Template.bind({});
Default.args = {
    rate: 288
};
