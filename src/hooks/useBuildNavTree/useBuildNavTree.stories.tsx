import React, { useState } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import useBuildNavTree from './useBuildNavTree';
import { rawNavData } from '../../utils/test-data';
import { Button } from '../../components';
import { Text } from '../../components/Text';

const Demo = () => {
	const [navTreePrintout, setNavTreePrintout] = useState<string>('');
	const navTree = useBuildNavTree({
		data: rawNavData,
		args: {
			section: 'main',
			start: '/restaurants/',
			depth: 3,
		},
	});

	function handleNavTreePrintout() {
		// eslint-disable-next-line no-console
		console.log('nav tree', navTree);
		setNavTreePrintout(JSON.stringify(navTree, null, '\t'));
	}

	return (
		<>
			<Button onClick={handleNavTreePrintout}>
				Build Nav Tree
			</Button>
			{!!navTreePrintout && (
				<>
					<Text>{navTreePrintout}</Text>
					<Text weight='bold'>
						See console to explore resulting object
					</Text>
				</>
			)}
		</>
	);
};

const meta: Meta = {
	title: 'Hooks/Use Build Nav Tree',
	component: Demo,
};

export default meta;

const Template: StoryFn = () => <Demo />;
export const Default = Template;
