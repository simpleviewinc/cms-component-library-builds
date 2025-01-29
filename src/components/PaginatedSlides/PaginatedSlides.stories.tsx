import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import PaginatedSlides, { type PaginatedSlidesProps } from './PaginatedSlides';

export default {
  title: 'System Assets/Pagination/Paginated Slides',
  component: PaginatedSlides,
} as Meta<typeof PaginatedSlides>;

const Template: StoryFn<typeof PaginatedSlides> = (
  args: PaginatedSlidesProps,
) => {
  return <PaginatedSlides {...args} />;
};

export const Default = Template.bind({});
Default.args = {};
