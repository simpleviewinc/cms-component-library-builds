import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';
import OfferDateValid from './OfferDateValid';

export default {
	title: 'Components/UI/Patterns/OfferDateValid',
	component: OfferDateValid,
} as ComponentMeta<typeof OfferDateValid>;

const Template: ComponentStory<typeof OfferDateValid> = (args) => {
	return <OfferDateValid {...args} />;
};

export const DateRange = Template.bind({});
DateRange.args = {
	startDate: new Date(),
	endDate: new Date('2024-03-25'),
};

export const NoEndDate = Template.bind({});
NoEndDate.args = {
	startDate: new Date(),
};

export const NoStartDate = Template.bind({});
NoStartDate.args = {
	endDate: new Date('2024-03-25'),
};
