import React from 'react';
import { Story, Meta } from '@storybook/react';
import useExpander from './useExpander';

export type DemoProps = {
	defaultOpen?: boolean;
	initialHeight?: number;
};

export const Demo = ({
	defaultOpen = false,
	initialHeight = 0,
}: DemoProps) => {
	const { ref, open, height, handleExpanderClick } =
		useExpander(defaultOpen);

	const contentContainer = {
		height: '200px',
		backgroundColor: 'red',
	};

	return (
		<div className='expand-example'>
			<div
				className='animated-container'
				style={{
					overflow: 'hidden',
					transition: 'height 300ms ease-in-out',
					height: open ? height : initialHeight,
				}}
				data-testid='animated-container'
			>
				<div
					ref={ref}
					className='content-container'
					style={contentContainer}
					data-testid='content-container'
					aria-hidden
				/>
			</div>
			<button
				onClick={handleExpanderClick}
				data-testid='button'
			>
				{open ? 'close' : 'open'}
			</button>
		</div>
	);
};

const meta: Meta = {
	title: 'useExpander',
	component: Demo,
	parameters: {
		docs: {
			description: {
				component:
					'The useExpander hook is used for collapsing or expanding content. Two div containers are needed, one outer and one inner. Pass the ref to the inner container, this will set the height for the outer container. Set the outer container to overflow: hidden;, the outer container will handle collapsing and expanding the content.',
			},
		},
	},
};

export default meta;

const Template: Story = (args) => <Demo {...args} />;
export const Default = Template.bind({});
Default.args = {};

export const VariableHeight = Template.bind({});
VariableHeight.args = {
	initialHeight: '100px',
};
