import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import SearchFilterBar, { type SearchFilterBarProps } from './SearchFilterBar';

export default {
  title: 'UI Controls/Search/Filter Bar',
  component: SearchFilterBar,
} as Meta<typeof SearchFilterBar>;

const Template: StoryFn<typeof SearchFilterBar> = (
  args: SearchFilterBarProps,
) => {
  return <SearchFilterBar {...args} />;
};

export const Default = Template.bind({});
Default.args = {};
