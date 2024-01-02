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
				Button Primary
			</Button>
			<Button
				{...args}
				variant='secondary'
			>
				Button Secondary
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
				Button Link
			</Button>
			<Button
				{...args}
				variant='inherit'
			>
				Button Inherit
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
				flexWrap: 'wrap',
			}}
		>
			<Button
				{...args}
				size='small'
			>
				Button Small
			</Button>
			<Button
				{...args}
				size='medium'
			>
				Button Medium
			</Button>
			<Button
				{...args}
				size='large'
			>
				Button Large
			</Button>
			<Button
				{...args}
				size='xlarge'
			>
				Button X Large
			</Button>
			<Button
				{...args}
				size='xxlarge'
			>
				Button 2X Large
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
				>
					Button Default
				</Button>
				<Button
					{...args}
					className='btn-hover'
				>
					Button Hovered
				</Button>
				<Button
					{...args}
					className='btn-focus-visible'
				>
					Button Focused
				</Button>
				<Button
					{...args}
					disabled
				>
					Button Disabled
				</Button>
				<Button
					{...args}
					aria-pressed='true'
				>
					Button Active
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
					variant='secondaryGray'
				>
					Button Default
				</Button>
				<Button
					{...args}
					variant='secondaryGray'
					className='btn-hover'
				>
					Button Hovered
				</Button>
				<Button
					{...args}
					variant='secondaryGray'
					className='btn-focus-visible'
				>
					Button Focused
				</Button>
				<Button
					{...args}
					variant='secondaryGray'
					disabled
				>
					Button Disabled
				</Button>
				<Button
					{...args}
					variant='secondaryGray'
					aria-pressed='true'
				>
					Button Active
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
				>
					Button Default
				</Button>
				<Button
					{...args}
					variant='secondary'
					className='btn-hover'
				>
					Button Hovered
				</Button>
				<Button
					{...args}
					variant='secondary'
					className='btn-focus-visible'
				>
					Button Focused
				</Button>
				<Button
					{...args}
					variant='secondary'
					disabled
				>
					Button Disabled
				</Button>
				<Button
					{...args}
					variant='secondary'
					aria-pressed='true'
				>
					Button Active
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
					variant='tertiaryGray'
				>
					Button Default
				</Button>
				<Button
					{...args}
					variant='tertiaryGray'
					className='btn-hover'
				>
					Button Hovered
				</Button>
				<Button
					{...args}
					variant='tertiaryGray'
					className='btn-focus-visible'
				>
					Button Focused
				</Button>
				<Button
					{...args}
					variant='tertiaryGray'
					disabled
				>
					Button Disabled
				</Button>
				<Button
					{...args}
					variant='tertiaryGray'
					aria-pressed='true'
				>
					Button Active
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
				>
					Button Default
				</Button>
				<Button
					{...args}
					variant='tertiary'
					className='btn-hover'
				>
					Button Hovered
				</Button>
				<Button
					{...args}
					variant='tertiary'
					className='btn-focus-visible'
				>
					Button Focused
				</Button>
				<Button
					{...args}
					variant='tertiary'
					disabled
				>
					Button Disabled
				</Button>
				<Button
					{...args}
					variant='tertiary'
					aria-pressed='true'
				>
					Button Active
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
					variant='linkGray'
				>
					Button Default
				</Button>
				<Button
					{...args}
					variant='linkGray'
					className='btn-hover'
				>
					Button Hovered
				</Button>
				<Button
					{...args}
					variant='linkGray'
					className='btn-focus-visible'
				>
					Button Focused
				</Button>
				<Button
					{...args}
					variant='linkGray'
					disabled
				>
					Button Disabled
				</Button>
				<Button
					{...args}
					variant='linkGray'
					aria-pressed='true'
				>
					Button Active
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
					startIcon={{ appearance: 'thin', name: 'caret-left' }}
					endIcon={{ appearance: 'thin', name: 'caret-right' }}
					variant='link'
				>
					Button Default
				</Button>
				<Button
					{...args}
					startIcon={{ appearance: 'thin', name: 'caret-left' }}
					endIcon={{ appearance: 'thin', name: 'caret-right' }}
					variant='link'
					className='btn-hover'
				>
					Button Hovered
				</Button>
				<Button
					{...args}
					variant='link'
					className='btn-focus-visible'
				>
					Button Focused
				</Button>
				<Button
					{...args}
					variant='link'
					disabled
				>
					Button Disabled
				</Button>
				<Button
					{...args}
					variant='link'
					aria-pressed='true'
				>
					Button Active
				</Button>
			</div>

		</div>
	);
};

const ButtonsTemplate: ComponentStory<typeof Button> = (args) => {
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
					startIcon={{ appearance: 'regular', name: 'chevron-left' }}
					endIcon={{ appearance: 'regular', name: 'chevron-right' }}
				>
					Default
				</Button>
				<Button
					{...args}
					startIcon={{ appearance: 'regular', name: 'chevron-left' }}
					endIcon={{ appearance: 'regular', name: 'chevron-right' }}
					className='btn-hover'
				>
					Hovered
				</Button>
				<Button
					{...args}
					startIcon={{ appearance: 'regular', name: 'chevron-left' }}
					endIcon={{ appearance: 'regular', name: 'chevron-right' }}
					className='btn-focus-visible'
				>
					Focused
				</Button>
				<Button
					{...args}
					startIcon={{ appearance: 'regular', name: 'chevron-left' }}
					endIcon={{ appearance: 'regular', name: 'chevron-right' }}
					disabled
				>
					Disabled
				</Button>
				<Button
					{...args}
					startIcon={{ appearance: 'regular', name: 'chevron-left' }}
					endIcon={{ appearance: 'regular', name: 'chevron-right' }}
					aria-pressed='true'
				>
					Active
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
					startIcon={{ appearance: 'regular', name: 'chevron-left' }}
				/>
				<Button
					{...args}
					startIcon={{ appearance: 'regular', name: 'chevron-left' }}
					className='btn-hover'
				/>
				<Button
					{...args}
					startIcon={{ appearance: 'regular', name: 'chevron-left' }}
					className='btn-focus-visible'
				/>
				<Button
					{...args}
					startIcon={{ appearance: 'regular', name: 'chevron-left' }}
					disabled
				/>
				<Button
					{...args}
					startIcon={{ appearance: 'regular', name: 'chevron-left' }}
					aria-pressed='true'
				/>
			</div>
		</div>
	);
};

export const Buttons = ButtonsTemplate.bind({});
Buttons.args = {
	variant: 'primary',
	size: 'small',
};