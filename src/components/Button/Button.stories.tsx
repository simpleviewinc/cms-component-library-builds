import { Meta, StoryFn } from '@storybook/react';
import React from 'react';
import { useToggle } from '../../hooks';
import Button from './Button';

export default {
	title: 'Components/UI/Elements/Button',
	component: Button,
} as Meta<typeof Button>;

const flexStyle: React.CSSProperties = {
	display: 'flex',
	gap: '20px',
	alignItems: 'center',
	flexWrap: 'wrap',
};

const ButtonsTemplate: StoryFn<typeof Button> = (args) => {
	const { variant, label } = args;
	const [darkBgColor, toggleBgColor] = useToggle(false);
	return (
		<>
		<Button onClick={toggleBgColor} style={{ marginBottom: '3rem' }} endIcon={{ name: darkBgColor ? 'sun' : 'moon' }}>Toggle Background</Button>
		<div style={{ display: 'grid', gap: '20px', padding: '2rem', backgroundColor: `${darkBgColor ? '#000' : ''}` }}>
			<div style={flexStyle}>
				<Button
					{...args}
					startIcon={{
						appearance: 'regular',
						name: 'chevron-left',
					}}
					endIcon={{
						appearance: 'regular',
						name: 'chevron-right',
					}}
				>
					Default
				</Button>
				<Button
					{...args}
					startIcon={{
						appearance: 'regular',
						name: 'chevron-left',
					}}
					endIcon={{
						appearance: 'regular',
						name: 'chevron-right',
					}}
					className='btn-hover'
				>
					Hovered
				</Button>
				<Button
					{...args}
					startIcon={{
						appearance: 'regular',
						name: 'chevron-left',
					}}
					endIcon={{
						appearance: 'regular',
						name: 'chevron-right',
					}}
					className='btn-focus-visible'
				>
					Focused
				</Button>
				<Button
					{...args}
					startIcon={{
						appearance: 'regular',
						name: 'chevron-left',
					}}
					endIcon={{
						appearance: 'regular',
						name: 'chevron-right',
					}}
					disabled
				>
					Disabled
				</Button>
				<Button
					{...args}
					startIcon={{
						appearance: 'regular',
						name: 'chevron-left',
					}}
					endIcon={{
						appearance: 'regular',
						name: 'chevron-right',
					}}
					aria-pressed='true'
				>
					Active
				</Button>
			</div>
			{variant !== 'linkGray' && variant !== 'link' && (
				<div style={flexStyle}>
					<Button
						{...args}
						label={label || 'Menu Button'}
						startIcon={{
							appearance: 'regular',
							name: 'bars',
						}}
					/>
					<Button
						{...args}
						label={label || 'Menu Button'}
						startIcon={{
							appearance: 'regular',
							name: 'bars',
						}}
						className='btn-hover'
					/>
					<Button
						{...args}
						label={label || 'Menu Button'}
						startIcon={{
							appearance: 'regular',
							name: 'bars',
						}}
						className='btn-focus-visible'
					/>
					<Button
						{...args}
						label={label || 'Menu Button'}
						startIcon={{
							appearance: 'regular',
							name: 'bars',
						}}
						disabled
					/>
					<Button
						{...args}
						label={label || 'Menu Button'}
						startIcon={{
							appearance: 'regular',
							name: 'bars',
						}}
						aria-pressed='true'
					/>
				</div>
			)}
		</div>
		</>
	);
};

export const Buttons = ButtonsTemplate.bind({});
Buttons.args = {
	variant: 'primary',
	size: 'small',
};

const Template: StoryFn<typeof Button> = (args) => {
	const { children } = args;
	return <Button {...args}>{children}</Button>;
};

export const Standard = Template.bind({});
Standard.args = {
	children: 'btn-primary',
	variant: 'primary',
	size: 'medium',
};

export const Variants: StoryFn<typeof Button> = (args) => {
	return (
		<div style={flexStyle}>
			<Button
				{...args}
				variant='primary'
			>
				Button Primary
			</Button>
			<Button
				{...args}
				variant='primaryWhite'
			>
				Button Primary White
			</Button>
			<Button
				{...args}
				variant='secondary'
			>
				Button Secondary
			</Button>
			<Button
				{...args}
				variant='secondaryGray'
			>
				Button Secondary Gray
			</Button>
			<Button
				{...args}
				variant='secondaryWhite'
			>
				Button Secondary White
			</Button>
			<Button
				{...args}
				variant='link'
			>
				Button Link
			</Button>
			<Button
				{...args}
				variant='linkGray'
			>
				Button Link Gray
			</Button>
			<Button
				{...args}
				variant='linkWhite'
			>
				Button Link White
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

export const Sizes: StoryFn<typeof Button> = (args) => {
	return (
		<div style={flexStyle}>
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
