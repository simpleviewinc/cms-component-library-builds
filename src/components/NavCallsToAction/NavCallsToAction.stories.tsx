import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import NavCallsToAction, {
	type NavCallsToActionProps,
} from './NavCallsToAction';
import Link from '../Link';
import Icon from '../Icon';
import { Text } from '../Text';

type NavCallsToActionStoryArgs = NavCallsToActionProps & {
	width?: number;
};

export default {
	title: 'Layouts/Modular/Nav Calls to Action',
	component: NavCallsToAction,
} as Meta<NavCallsToActionStoryArgs>;

const Template: StoryFn<NavCallsToActionStoryArgs> = (
	args: NavCallsToActionStoryArgs,
) => {
	const { width = 400, ...rest } = args;

	return (
		<NavCallsToAction
			style={{
				maxWidth: `${width}px`,
			}}
			{...rest}
		/>
	);
};

export const Default = Template.bind({});
Default.args = {
	children: (
		<>
			<Link
				to={{
					url: 'https://simpleviewinc.com',
					target: '_blank',
				}}
				size='xlarge'
				variant='primaryWhite'
			>
				Button CTA
			</Link>
			<div
				style={{
					display: 'flex',
					alignItems: 'center',
					gap: '6px',
				}}
			>
				<Icon
					name='cloud'
					appearance='regular'
				/>
				<Text
					as='span'
					variant='textMd'
					weight='medium'
					style={{
						color: 'var(--brand-300)',
					}}
				>
					75&deg;
				</Text>
			</div>
			<div
				style={{
					display: 'flex',
					alignItems: 'center',
					gap: '6px',
				}}
			>
				<Icon
					name='heart'
					appearance='regular'
				/>
				<Text
					as='span'
					variant='textMd'
					weight='medium'
					style={{
						color: 'var(--brand-300)',
					}}
				>
					13
				</Text>
			</div>
			<Icon
				name='search'
				appearance='regular'
			/>
		</>
	),
	width: 400,
};

Default.argTypes = {
	width: {
		control: {
			type: 'number',
			min: 200,
			max: 1000,
			step: 50,
		},
		description:
			'For Storybook testing only and is not a part of the Nav Calls to Action compponent. Sets the max-width (px) of the parent container.',
	},
	children: {
		table: {
			disable: true,
		},
	},
};
