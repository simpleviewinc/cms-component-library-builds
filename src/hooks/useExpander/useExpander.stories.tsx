import React from 'react';
import { StoryFn, Meta } from '@storybook/react-webpack5';
import useExpander from './useExpander';

export type DemoProps = {
	defaultOpen?: boolean;
	initialHeight?: number;
	withText?: boolean;
};

const Demo = ({
	defaultOpen = false,
	initialHeight = 0,
	withText,
}: DemoProps) => {
	const { ref, open, height, handleExpanderClick } =
		useExpander(defaultOpen);

	const contentContainerStyles = {
		padding: '20px',
		backgroundColor: 'rgb(201, 199, 199)',
		display: 'flex',
		flexDirection: 'column' as const,
	};

	const someContent = {
		height: '100px',
		margin: '20px',
	};

	const buttonStyles = {
		padding: '10px 20px',
		borderRadius: '5px',
		fontSize: '1.3rem',
	};

	const testText =
		"Yeah, but your <strong>scientists <em>were</em> so preoccupied</strong> with whether or not they could, <small>they didn't stop to think if they <b>should</b></small>. I was part of something special. Remind me to thank John for a lovely weekend. They're using our own satellites against us. And the clock is ticking. Do you have any idea how long it takes those cups to decompose. What do they got in there? King Kong? God creates dinosaurs. God destroys dinosaurs. God creates Man. Man destroys God. Man creates Dinosaurs. God help us, we're in the hands of engineers.";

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
				{withText && (
					<div
						ref={ref as React.RefObject<HTMLDivElement>}
						className='content-container'
						style={contentContainerStyles}
						data-testid='content-container'
						// eslint-disable-next-line react/no-danger
						dangerouslySetInnerHTML={{ __html: testText }}
					/>
				)}
				{!withText && (
					<div
						ref={ref as React.RefObject<HTMLDivElement>}
						className='content-container'
						style={contentContainerStyles}
						data-testid='content-container'
					>
						<div
							style={{
								...someContent,
								backgroundColor: 'red',
							}}
						/>
						<div
							style={{
								...someContent,
								backgroundColor: 'blue',
							}}
						/>
						<div
							style={{
								...someContent,
								backgroundColor: 'green',
							}}
						/>
					</div>
				)}
			</div>
			<button
				onClick={() => handleExpanderClick()}
				data-testid='button'
				style={buttonStyles}
			>
				{open ? 'close' : 'open'}
			</button>
		</div>
	);
};

export default {
	title: 'Hooks/Use Expander',
	component: Demo,
	parameters: {
		docs: {
			description: {
				component:
					'The useExpander hook is used for collapsing or expanding content. Two div containers are needed, one outer and one inner. Pass the ref to the inner container, this will set the height for the outer container. Set the outer container to overflow: hidden;, the outer container will handle collapsing and expanding the content.',
			},
		},
	},
} as Meta<typeof Demo>;

const Template: StoryFn = (args) => <Demo {...args} />;
export const DefaultWithText = Template.bind({});
DefaultWithText.args = {
	withText: true,
};

export const DefaultWithItems = Template.bind({});
DefaultWithItems.args = {};

export const VariableHeightWithText = Template.bind({});
VariableHeightWithText.args = {
	initialHeight: '100px',
	withText: true,
};

export const VariableHeightWithItems = Template.bind({});
VariableHeightWithItems.args = {
	initialHeight: '100px',
};
