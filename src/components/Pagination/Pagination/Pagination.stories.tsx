import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Pagination, { type PaginationProps } from './Pagination';

export default {
    title: 'System Assets/Pagination/Pagination',
    component: Pagination,
} as Meta<typeof Pagination>;

const Template: StoryFn<typeof Pagination> = (
    args: PaginationProps,
) => {
    return <Pagination {...args} />;
};

export const Default = Template.bind({});
Default.args = {};
