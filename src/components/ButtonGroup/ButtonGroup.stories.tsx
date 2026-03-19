import React from 'react';
import { Meta, StoryFn } from '@storybook/react-webpack5';
import { faCat } from '@fortawesome/pro-solid-svg-icons';
import ButtonGroup, { type ButtonGroupProps } from './ButtonGroup';
import Button from '../Button';

export default {
	title: 'UI Controls/Button Group',
	component: ButtonGroup,
} as Meta<typeof ButtonGroup>;

const Template: StoryFn<typeof ButtonGroup> = (
	args: ButtonGroupProps,
) => {
	const { children, ...restArgs } = args;
	return (
		<section
			style={{
				display: 'flex',
				flexDirection: 'column',
				gap: '2rem',
				width: '100%',
				maxWidth: '420px',
			}}
		>
			<div>
				<ButtonGroup {...restArgs}>{children}</ButtonGroup>
			</div>
		</section>
	);
};

export const Default = Template.bind({});
Default.args = {
	'aria-label': 'Button Group Label',
	children: (
		<>
			<Button
				key='Button1'
				label='This is a label'
				size='large'
				startIcon={{
					def: faCat,
				}}
				variant='secondary'
				// eslint-disable-next-line no-console
				onClick={() => console.log('Button 1 clicked')}
			>
				Button 1
			</Button>
			<Button
				key='Button2'
				label='This is a label'
				size='large'
				startIcon={{
					def: faCat,
				}}
				variant='primary'
				// eslint-disable-next-line no-console
				onClick={() => console.log('Button 2 clicked')}
			>
				A Button With A Long Label
			</Button>
		</>
	),
};
