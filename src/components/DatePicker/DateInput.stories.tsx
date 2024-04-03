import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import DateInput, { type DateInputProps } from './DateInput';

export default {
	title: 'UI Controls/LEO/Date Picker/Date Input',
	component: DateInput,
} as Meta<typeof DateInput>;

const Template: StoryFn<typeof DateInput> = (args: DateInputProps) => {
	const { date, ...restArgs } = { ...args };
	let sanitizedDate = date || new Date().toISOString();

	// Storybook does not allow an ISOString to be passed in on non-doc controls.
	// This is a Storybook workaround accepting a string with double quotes to be passed as a prop,
	// then removing the extra set of quotes.
	// https://storybook.js.org/docs/writing-stories/args#setting-args-through-the-url
	if (!!date && typeof date === 'string') {
		sanitizedDate = date.slice(1, -1);
	}
	const [selectedDate, setDate] = React.useState(sanitizedDate);
	return (
		<>
			<DateInput
				date={sanitizedDate}
				{...restArgs}
				setDate={setDate}
			/>
			<br />
			<br />
			Date: <code>{selectedDate}</code>
		</>
	);
};

export const Default = Template.bind({});
Default.args = {
	date: "'2024-06-06T13:47:11.000Z'",
	name: 'date-input-name',
	label: 'date input label',
	size: 'sm',
};
