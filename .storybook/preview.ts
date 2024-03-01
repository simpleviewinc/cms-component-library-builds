import '../src/styles/global.css';

import type { Preview } from '@storybook/react';

const preview: Preview = {
	parameters: {
		actions: { argTypesRegex: '^on[A-Z].*' },
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/,
			},
		},
		options: {
			storySort: {
				order: [
					'Introduction',
					'Universal Styles',
					'UI Controls',
					'System Assets',
					'Widgets',
					'Modules',
					'Layouts',
					'Hooks',
					'Utilities',
				],
			},
		}
	},
};

export default preview;
