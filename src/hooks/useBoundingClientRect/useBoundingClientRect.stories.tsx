import React, { useRef } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import useBoundingClientRect from './useBoundingClientRect';

const Demo = () => {
	const ref = useRef<HTMLDivElement>(null);
	const rect = useBoundingClientRect(ref);
	return (
		<div>
			<div
				ref={ref}
				style={{
					inlineSize: 400,
					blockSize: 300,
					backgroundColor: 'red',
				}}
			/>
			<p>{JSON.stringify(rect?.toJSON())}</p>
		</div>
	);
};

const meta: Meta = {
	title: 'Hooks/Use Bounding Client Rect',
	component: Demo,
};

export default meta;

const Template: StoryFn = (args) => <Demo {...args} />;
export const Default = Template.bind({});
Default.args = {};
