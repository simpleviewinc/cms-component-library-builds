import { Meta, StoryFn } from '@storybook/react';
import React from 'react';

import Link from './Link';

export default {
	title: 'Components/UI/Elements/Link',
	component: Link,
} as Meta<typeof Link>;

const Template: StoryFn<typeof Link> = (args) => {
	const { children } = args;
	return <Link {...args}>{children}</Link>;
};

export const Standard = Template.bind({});
Standard.args = {
	to: {
		url: '/',
		target: '_self',
	},
	target: '_self',
	variant: 'link',
	children: 'I am a link',
};
Standard.parameters = {
	controls: {
		exclude: ['onMouseEnter', 'onTouchStart', 'onClick'],
	},
};

export const Variants: StoryFn<typeof Link> = (args) => {
	return (
		<div
			style={{
				display: 'flex',
				gap: '20px',
				alignItems: 'center',
			}}
		>
			<Link
				variant='link'
				{...args}
			>
				Link
			</Link>
			<Link
				variant='inherit'
				{...args}
			>
				Inherit
			</Link>
			<Link
				variant='primary'
				{...args}
			>
				Primary
			</Link>
			<Link
				variant='secondary'
				{...args}
			>
				Secondary
			</Link>
			<Link
				variant='tertiary'
				{...args}
			>
				Tertiary
			</Link>
		</div>
	);
};
Variants.args = {
	to: {
		url: '/',
		target: '_self',
	},
	target: '_self',
};
Variants.parameters = {
	controls: {
		include: ['to'],
	},
};

export const Sizes: StoryFn<typeof Link> = (args) => {
	return (
		<div
			style={{
				display: 'flex',
				gap: '20px',
				alignItems: 'center',
			}}
		>
			<Link
				variant='primary'
				size='small'
				{...args}
			>
				Small
			</Link>
			<Link
				variant='primary'
				size='medium'
				{...args}
			>
				Medium
			</Link>
			<Link
				variant='primary'
				size='large'
				{...args}
			>
				Large
			</Link>
		</div>
	);
};
Sizes.args = {
	to: {
		url: '/',
		target: '_self',
	},
	target: '_self',
};
Sizes.parameters = {
	controls: {
		include: ['to'],
	},
};

export const States: StoryFn<typeof Link> = (args) => {
	return (
		<div style={{ display: 'grid', gap: '20px' }}>
			<div
				style={{
					display: 'flex',
					gap: '20px',
					alignItems: 'center',
				}}
			>
				<Link
					aria-pressed='true'
					variant='link'
					{...args}
				>
					Active
				</Link>
				<Link
					className='btn-focus-visible'
					variant='link'
					{...args}
				>
					Focused
				</Link>
				<Link
					className='btn-hover'
					variant='link'
					{...args}
				>
					Hovered
				</Link>
			</div>
			<div
				style={{
					display: 'flex',
					gap: '20px',
					alignItems: 'center',
				}}
			>
				<Link
					aria-pressed='true'
					variant='inherit'
					{...args}
				>
					Active
				</Link>
				<Link
					className='btn-focus-visible'
					variant='inherit'
					{...args}
				>
					Focused
				</Link>
				<Link
					className='btn-hover'
					variant='inherit'
					{...args}
				>
					Hovered
				</Link>
			</div>
			<div
				style={{
					display: 'flex',
					gap: '20px',
					alignItems: 'center',
				}}
			>
				<Link
					aria-pressed='true'
					variant='primary'
					{...args}
				>
					Active
				</Link>
				<Link
					className='btn-focus-visible'
					variant='primary'
					{...args}
				>
					Focused
				</Link>
				<Link
					className='btn-hover'
					variant='primary'
					{...args}
				>
					Hovered
				</Link>
			</div>
			<div
				style={{
					display: 'flex',
					gap: '20px',
					alignItems: 'center',
				}}
			>
				<Link
					aria-pressed='true'
					variant='secondary'
					{...args}
				>
					Active
				</Link>
				<Link
					className='btn-focus-visible'
					variant='secondary'
					{...args}
				>
					Focused
				</Link>
				<Link
					className='btn-hover'
					variant='secondary'
					{...args}
				>
					Hovered
				</Link>
			</div>
			<div
				style={{
					display: 'flex',
					gap: '20px',
					alignItems: 'center',
				}}
			>
				<Link
					aria-pressed='true'
					variant='tertiary'
					{...args}
				>
					Active
				</Link>
				<Link
					className='btn-focus-visible'
					variant='tertiary'
					{...args}
				>
					Focused
				</Link>
				<Link
					className='btn-hover'
					variant='tertiary'
					{...args}
				>
					Hovered
				</Link>
			</div>
		</div>
	);
};
States.args = {
	to: {
		url: '/',
		target: '_self',
	},
	target: '_self',
};
States.parameters = {
	controls: {
		include: ['to'],
	},
};
