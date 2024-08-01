import React from 'react';
import { ArgTypes, Meta, StoryFn } from '@storybook/react';
import useBuildNavTree, { BuildNavTreeArgs } from './useBuildNavTree';
import { rawNavData } from '../../utils/test-data/NavTestData';
import { Text } from '../../components/Text';

const argTypes: Partial<ArgTypes<BuildNavTreeArgs>> = {
	docs: {
		type: {
			name: 'array',
			required: true,
			value: {
				name: 'object',
				required: true,
				value: {
					label: {
						name: 'string',
					},
					name: {
						name: 'string',
					},
					id: {
						name: 'string',
					},
					title: {
						name: 'string',
					},
					href: {
						name: 'string',
					},
					folderHref: {
						name: 'string',
					},
					section: {
						name: 'string',
					},
					isSection: {
						name: 'boolean',
					},
					parent_id: {
						name: 'string',
					},
					new_window: {
						name: 'boolean',
					},
					sortorder: {
						name: 'number',
					},
				},
			},
		},
		description: `The raw nav data fetched from the API. Typically \`docs\` is nested inside a \`data\` object.`,
	},
	args: {
		type: {
			name: 'object',
			required: true,
			value: {
				section: {
					name: 'string',
				},
				start: {
					name: 'string',
				},
				depth: {
					name: 'number',
				},
			},
		},
		description: `Additional arguments for formatting the raw nav data.`,
	},
	callback: {
		type: {
			name: 'function',
			required: false,
		},
		description: `A callback function to be executed after the nav tree has been constructed. The fully formatted nav tree created in \`useBuildNavTree\` is passed in as an argument.`,
	},
};

export const Demo: StoryFn<BuildNavTreeArgs> = ({
	docs,
	args,
	callback = () => {},
}: BuildNavTreeArgs) => {
	const navTree = useBuildNavTree({
		docs,
		args,
		callback,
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
			<code>
				<Text as='pre'>
					{JSON.stringify(navTree, null, '\t')}
				</Text>
			</code>
			<Text weight='bold'>
				Check the console to explore the <code>navTree</code>{' '}
				object.
			</Text>
		</div>
	);
};

Demo.args = {
	docs: rawNavData.docs,
	args: {
		section: 'main',
		start: '/restaurants/',
		depth: 3,
	},
};
// NOTE: Docs are written here as they are not pulled in automatically from hooks.
Demo.parameters = {
	docs: {
		description: {
			story: `The \`useBuildNavTree\` hook returns a fully formatted nav tree object for use in building site navigations`,
		},
		source: {
			type: 'code',
		},
	},
};
Demo.argTypes = argTypes;

export default {
	title: 'Hooks/Use Build Nav Tree',
	component: Demo,
} as Meta<typeof Demo>;
