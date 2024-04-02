import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import DateInput, { type DateInputProps } from './DateInput';

export default {
	title: 'UI Controls/LEO/Date Picker/Date Input',
	component: DateInput,
} as Meta<typeof DateInput>;

const Template: StoryFn<typeof DateInput> = (args: DateInputProps) => {
	const [date, setDate] = React.useState(new Date().toISOString());
	return (
		<>
			<DateInput {...args} setDate={setDate} />
			<br />
			<br />
			Date: <code>{date}</code>
		</>
	);
};

export const Default = Template.bind({});
Default.args = {
	date: new Date().toISOString(),
};
