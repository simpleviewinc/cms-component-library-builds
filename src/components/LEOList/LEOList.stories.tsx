import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import LEOList, { type LEOListProps } from './LEOList';

export default {
  title: 'Modules/LEO List',
  component: LEOList,
} as Meta<typeof LEOList>;

const Template: StoryFn<typeof LEOList> = (
  args: LEOListProps,
) => {
  return <LEOList {...args} />;
};

export const Default = Template.bind({});
Default.args = {};
