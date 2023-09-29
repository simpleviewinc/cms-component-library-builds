import { ComponentMeta, ComponentStory } from '@storybook/react';
import React from 'react';

import Button from './Button';

export default {
	title: 'Components/UI/Elements/Button',
	component: Button,
} as ComponentMeta<typeof Button>;

const Template: ComponentStory<typeof Button> = (args) => {
	const { children } = args;
	return <Button {...args}>{children}</Button>;
};

export const Standard = Template.bind({});
Standard.args = {
	children: 'btn-primary',
	variant: 'primary',
	size: 'medium',
};

export const Variants: ComponentStory<typeof Button> = (args) => {
	return (
		<div
			style={{
				display: 'flex',
				gap: '20px',
				alignItems: 'center',
			}}
		>
			<Button
				{...args}
				variant='primary'
			>
				Primary
			</Button>
			<Button
				{...args}
				variant='secondary'
			>
				Secondary
			</Button>
			<Button
				{...args}
				variant='tertiary'
			>
				Tertiary
			</Button>
			<Button
				{...args}
				variant='link'
			>
				Link
			</Button>
			<Button
				{...args}
				variant='inherit'
			>
				Inherit
			</Button>
		</div>
	);
};

export const Sizes: ComponentStory<typeof Button> = (args) => {
	return (
		<div
			style={{
				display: 'flex',
				gap: '20px',
				alignItems: 'center',
			}}
		>
			<Button
				{...args}
				size='small'
			>
				Small
			</Button>
			<Button
				{...args}
				size='medium'
			>
				Medium
			</Button>
			<Button
				{...args}
				size='large'
			>
				Large
			</Button>
		</div>
	);
};

export const WithIcons: ComponentStory<typeof Button> = (args) => {
	return (
		<div
			style={{
				display: 'flex',
				flexWrap: 'wrap',
				gap: '20px',
				alignItems: 'center',
			}}
		>
			<Button
				{...args}
				startIcon={{ appearance: 'solid', name: 'arrow-left' }}
			>
				Start
			</Button>
			<Button
				{...args}
				endIcon={{ appearance: 'duotone', name: 'arrow-right' }}
			>
				End
			</Button>
			<Button
				{...args}
				startIcon={{ appearance: 'thin', name: 'caret-left' }}
				endIcon={{ appearance: 'thin', name: 'caret-right' }}
			>
				Start & End
			</Button>
			<Button
				{...args}
				startIcon={{ appearance: 'thin', name: 'caret-left' }}
				endIcon={{ appearance: 'thin', name: 'caret-right' }}
			>
				Starting & Ending
			</Button>
			<Button
				{...args}
				startIcon={{ appearance: 'thin', name: 'caret-left' }}
				endIcon={{ appearance: 'thin', name: 'caret-right' }}
			>
				VeryLongButtonTitle
			</Button>
		</div>
	);
};

export const States: ComponentStory<typeof Button> = (args) => {
	return (
		<div style={{ display: 'grid', gap: '20px' }}>
			<div
				style={{
					display: 'flex',
					gap: '20px',
					alignItems: 'center',
				}}
			>
				<Button
					{...args}
					disabled
				>
					Disabled
				</Button>
				<Button
					{...args}
					aria-pressed='true'
				>
					Active
				</Button>
				<Button
					{...args}
					className='btn-focus-visible'
				>
					Focused
				</Button>
				<Button
					{...args}
					className='btn-hover'
				>
					Hovered
				</Button>
			</div>

			<div
				style={{
					display: 'flex',
					gap: '20px',
					alignItems: 'center',
				}}
			>
				<Button
					{...args}
					variant='secondary'
					disabled
				>
					Disabled
				</Button>
				<Button
					{...args}
					variant='secondary'
					aria-pressed='true'
				>
					Active
				</Button>
				<Button
					{...args}
					variant='secondary'
					className='btn-focus-visible'
				>
					Focused
				</Button>
				<Button
					{...args}
					variant='secondary'
					className='btn-hover'
				>
					Hovered
				</Button>
			</div>

			<div
				style={{
					display: 'flex',
					gap: '20px',
					alignItems: 'center',
				}}
			>
				<Button
					{...args}
					variant='tertiary'
					disabled
				>
					Disabled
				</Button>
				<Button
					{...args}
					variant='tertiary'
					aria-pressed='true'
				>
					Active
				</Button>
				<Button
					{...args}
					variant='tertiary'
					className='btn-focus-visible'
				>
					Focused
				</Button>
				<Button
					{...args}
					variant='tertiary'
					className='btn-hover'
				>
					Hovered
				</Button>
			</div>

			<div
				style={{
					display: 'flex',
					gap: '20px',
					alignItems: 'center',
				}}
			>
				<Button
					{...args}
					variant='link'
					disabled
				>
					Disabled
				</Button>
				<Button
					{...args}
					variant='link'
					aria-pressed='true'
				>
					Active
				</Button>
				<Button
					{...args}
					variant='link'
					className='btn-focus-visible'
				>
					Focused
				</Button>
				<Button
					{...args}
					variant='link'
					className='btn-hover'
				>
					Hovered
				</Button>
			</div>

			<div
				style={{
					display: 'flex',
					gap: '20px',
					alignItems: 'center',
				}}
			>
				<Button
					{...args}
					variant='inherit'
					disabled
				>
					Disabled
				</Button>
				<Button
					{...args}
					variant='inherit'
					aria-pressed='true'
				>
					Active
				</Button>
				<Button
					{...args}
					variant='inherit'
					className='btn-focus-visible'
				>
					Focused
				</Button>
				<Button
					{...args}
					variant='inherit'
					className='btn-hover'
				>
					Hovered
				</Button>
			</div>
		</div>
	);
};
