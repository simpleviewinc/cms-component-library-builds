import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';
import Icon from './Icon';
import Button from '../Button';

export default {
	title: 'Universal Styles/Icon',
	component: Icon,
} as ComponentMeta<typeof Icon>;

const FoundationsTemplate: ComponentStory<typeof Icon> = (args) => (
	<div
		style={{
			display: 'grid',
			gridTemplateColumns: '100px 1fr',
			rowGap: '8px',
		}}
	>
		<span>Fixed</span>
		<div>
			<Icon
				widthType='fixed'
				{...args}
			/>
		</div>
		<span>Inherit</span>
		<div>
			<Icon
				widthType='inherit'
				{...args}
			/>
		</div>
	</div>
);

export const Icons = FoundationsTemplate.bind({});
Icons.args = {
	name: 'chevron-right',
	appearance: 'sharp',
	iconSize: 'md',
};
Icons.argTypes = {
	widthType: {
		table: {
			disable: true,
		},
	},
};

const Template: ComponentStory<typeof Icon> = (args) => (
	<Icon {...args} />
);

export const SingleIcon = Template.bind({});
SingleIcon.args = {
	name: 'playstation',
	appearance: 'brands',
	iconSize: 'custom',
	customSize: 3.75,
	widthType: 'fixed',
};

export const FixedAndInheritVariantUseCases: ComponentStory<
	typeof Icon
> = () => (
	<div>
		<h6>Inherit (preferred) for buttons</h6>
		<div
			style={{
				display: 'flex',
				flexWrap: 'wrap',
				gap: '8px',
				marginBottom: '16px',
			}}
		>
			<Button>
				<span
					style={{
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						gap: '10px',
					}}
				>
					xsmall
					<Icon
						name='caret-right'
						widthType='inherit'
						iconSize='xs'
					/>
				</span>
			</Button>
			<Button>
				<span
					style={{
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						gap: '10px',
					}}
				>
					small
					<Icon
						name='caret-right'
						widthType='inherit'
						iconSize='sm'
					/>
				</span>
			</Button>
			<Button>
				<span
					style={{
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						gap: '10px',
					}}
				>
					medium
					<Icon
						name='caret-right'
						widthType='inherit'
						iconSize='md'
					/>
				</span>
			</Button>
		</div>
		<h6>Fixed</h6>
		<div
			style={{
				display: 'flex',
				flexWrap: 'wrap',
				gap: '8px',
				marginBottom: '16px',
			}}
		>
			<Button>
				<span
					style={{
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						gap: '10px',
					}}
				>
					xsmall
					<Icon
						name='caret-right'
						widthType='fixed'
						iconSize='xs'
					/>
				</span>
			</Button>
			<Button>
				<span
					style={{
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						gap: '10px',
					}}
				>
					small
					<Icon
						name='caret-right'
						widthType='fixed'
						iconSize='sm'
					/>
				</span>
			</Button>
			<Button>
				<span
					style={{
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						gap: '10px',
					}}
				>
					medium
					<Icon
						name='caret-right'
						widthType='fixed'
						iconSize='md'
					/>
				</span>
			</Button>
		</div>
		<h6>Inherit</h6>
		<ul style={{ listStyle: 'none', marginBottom: '16px' }}>
			<li style={{ display: 'flex', gap: '4px' }}>
				<Icon
					name='caret-right'
					widthType='inherit'
					iconSize='md'
				/>
				Inherit Medium
			</li>
			<li style={{ display: 'flex', gap: '4px' }}>
				<Icon
					name='arrow-right'
					widthType='inherit'
					iconSize='md'
				/>
				Inherit Medium
			</li>
			<li style={{ display: 'flex', gap: '4px' }}>
				<Icon
					name='chevron-right'
					widthType='inherit'
					iconSize='md'
				/>
				Inherit Medium
			</li>
			<li style={{ display: 'flex', gap: '4px' }}>
				<Icon
					name='right'
					widthType='inherit'
					iconSize='md'
				/>
				Inherit Medium
			</li>
		</ul>
		<h6>Fixed (preferred) for lists</h6>
		<ul style={{ listStyle: 'none', marginBottom: '16px' }}>
			<li style={{ display: 'flex', gap: '4px' }}>
				<Icon
					name='caret-right'
					widthType='fixed'
					iconSize='md'
				/>
				Fixed Medium
			</li>
			<li style={{ display: 'flex', gap: '4px' }}>
				<Icon
					name='arrow-right'
					widthType='fixed'
					iconSize='md'
				/>
				Fixed Medium
			</li>
			<li style={{ display: 'flex', gap: '4px' }}>
				<Icon
					name='chevron-right'
					widthType='fixed'
					iconSize='md'
				/>
				Fixed Medium
			</li>
			<li style={{ display: 'flex', gap: '4px' }}>
				<Icon
					name='right'
					widthType='fixed'
					iconSize='md'
				/>
				Fixed Medium
			</li>
		</ul>
	</div>
);
