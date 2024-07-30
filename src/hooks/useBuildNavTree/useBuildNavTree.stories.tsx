import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import useBuildNavTree from './useBuildNavTree';
import { rawNavData } from '../../utils/test-data';
import { Text } from '../../components/Text';

const Demo = () => {
	const navTree = useBuildNavTree({
		data: rawNavData,
		args: {
			section: 'main',
			start: '/restaurants/',
			depth: 3,
		},
	});

	// eslint-disable-next-line no-console
	console.log(navTree);

	return (
		<div
			style={{
				display: 'grid',
				gridTemplateColumns: 'minmax(0, 1fr)',
				gap: '2rem',
			}}
		>
			<Text>{JSON.stringify(navTree, null, '\t')}</Text>
			<Text weight='bold'>
				Check the console to explore the <code>navTree</code>{' '}
				object.
			</Text>
		</div>
	);
};

const meta: Meta = {
	title: 'Hooks/Use Build Nav Tree',
	component: Demo,
};

export default meta;

const Template: StoryFn = () => <Demo />;
export const Default = Template;
