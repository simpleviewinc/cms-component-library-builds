import { Meta, StoryFn } from '@storybook/react-webpack5';
import React from 'react';
import OfferDateValid from './OfferDateValid';

export default {
	title: 'System Assets/Offer Date Valid',
	component: OfferDateValid,
} as Meta<typeof OfferDateValid>;

const Template: StoryFn<typeof OfferDateValid> = (args) => {
	return <OfferDateValid {...args} />;
};

export const DateRange = Template.bind({});
DateRange.args = {
	startDate: new Date().toISOString(),
	endDate: new Date('2024-03-25').toISOString(),
};

export const NoEndDate = Template.bind({});
NoEndDate.args = {
	startDate: new Date().toISOString(),
};

export const NoStartDate = Template.bind({});
NoStartDate.args = {
	endDate: new Date('2024-03-25').toISOString(),
};
