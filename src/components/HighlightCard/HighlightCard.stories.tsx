import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import HighlightCard, { type HighlightCardProps } from './HighlightCard';
import lodgingCollectionTestData from '../../utils/test-data/collections/LodgingCollectionTestData';

export default {
  title: 'Widgets/Highlight Card',
  component: HighlightCard,
} as Meta<typeof HighlightCard>;

const Template: StoryFn<typeof HighlightCard> = (
  args: HighlightCardProps,
) => {
  return <HighlightCard {...args} />;
};

export const Default = Template.bind({});
Default.args = {
  dataArray: lodgingCollectionTestData.slice(0, 2),
};
