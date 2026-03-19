import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import useTruncateText, {
	TruncateTextArgs,
	Breakpoint,
} from './useTruncateText';

type DemoProps = {
	containerSize: number;
	str: string;
	limit?: number | Breakpoint[];
	useEllipsis?: TruncateTextArgs['useEllipsis'];
	preserveHTML?: TruncateTextArgs['preserveHTML'];
};

const Demo = ({
	containerSize,
	str,
	limit = 100,
	useEllipsis = true,
	preserveHTML = false,
}: DemoProps) => {
	const { truncatedText: text, ref } = useTruncateText(str, {
		limit,
		useEllipsis,
		preserveHTML,
	});

	return (
		<div
			ref={ref}
			style={{ width: `${containerSize}%` }}
		>
			{preserveHTML ? (
				// eslint-disable-next-line react/no-danger
				<div dangerouslySetInnerHTML={{ __html: text }} />
			) : (
				<div>{text}</div>
			)}
		</div>
	);
};

export default {
	title: 'Hooks/Use Truncate Text',
	component: Demo,
	argTypes: {
		containerSize: {
			control: {
				type: 'range',
				min: 0,
				max: 100,
			},
			defaultValue: 100,
		},
		str: {
			control: {
				type: 'text',
			},
			defaultValue:
				"<p>Yeah, but your <strong>scientists <em>were</em> so preoccupied</strong> with whether or not they could, <small>they didn't stop to think if they <b>should</b></small>. I was part of something special. Remind me to thank John for a lovely weekend. They're using our own satellites against us. And the clock is ticking. Do you have any idea how long it takes those cups to decompose. What do they got in there? King Kong? God creates dinosaurs. God destroys dinosaurs. God creates Man. Man destroys God. Man creates Dinosaurs. God help us, we're in the hands of engineers.</p>",
		},
		limit: {
			control: {
				type: 'number',
			},
			defaultValue: 100,
		},
		useEllipsis: {
			control: {
				type: 'boolean',
			},
			defaultValue: true,
		},
		preserveHTML: {
			control: {
				type: 'boolean',
			},
			defaultValue: false,
		},
	},
	parameters: {
		controls: { expanded: true },
	},
} as Meta<typeof Demo>;

const Template: StoryFn<DemoProps> = (args) => <Demo {...args} />;
export const Default = Template.bind({});
Default.args = {};

export const WithHTML = Template.bind({});
WithHTML.args = {
	str: "<p>Yeah, but your <strong>scientists <em>were</em> so preoccupied</strong> with whether or not they could, <small>they didn't stop to think if they <b>should</b></small>. I was part of something special. Remind me to thank John for a lovely weekend. They're using our own satellites against us. And the clock is ticking. Do you have any idea how long it takes those cups to decompose. What do they got in there? King Kong? God creates dinosaurs. God destroys dinosaurs. God creates Man. Man destroys God. Man creates Dinosaurs. God help us, we're in the hands of engineers.</p>",
	preserveHTML: true,
};

export const WithResponsiveLimit = Template.bind({});
WithResponsiveLimit.args = {
	limit: [
		{ limit: 25, breakpoint: 0 },
		{ limit: 50, breakpoint: 300 },
		{ limit: 100, breakpoint: 800 },
		{ limit: 300, breakpoint: 1200 },
	],
};
