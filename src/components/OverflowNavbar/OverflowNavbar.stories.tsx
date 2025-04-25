import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import OverflowNavbar, { type OverflowNavbarProps } from './OverflowNavbar';
import navCollectionTestData from '../../utils/test-data/collections/NavigationCollectionTestData';

export default {
  title: 'Widgets/ Overflow Navbar',
  component: OverflowNavbar,
  parameters: {
		layout: 'fullscreen',
	},
} as Meta<typeof OverflowNavbar>;

const Template: StoryFn<typeof OverflowNavbar> = (
  args: OverflowNavbarProps,
) => {
  return <OverflowNavbar {...args} />;
};

export const Default = Template.bind({});
Default.args = {
  navLinks: navCollectionTestData,
  buttonText: 'All Categories',
  buttonProps: {
    size: 'large',
    variant: 'primary',
    endIcon: {
      name: 'list'
    }
  },
  linkIcon: {
    name: 'chevron-right',
  }
};
