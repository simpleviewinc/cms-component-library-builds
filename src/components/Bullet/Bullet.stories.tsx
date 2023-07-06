import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';
import Bullet from './Bullet';
import { IconProps } from '../Icon';

export default {
  title: 'Components/UI/Patterns/Bullet',
  component: Bullet,
} as ComponentMeta<typeof Bullet>;

const Template: ComponentStory<typeof Bullet> = (args) => <Bullet {...args} />;

export const TextMarker = Template.bind({});
TextMarker.args = {
  marker: '3',
};

export const IconMarker = Template.bind({});
IconMarker.args = {
  marker: {
    name: 'umbrella-beach',
    appearance: 'solid',
  } as IconProps,
};
