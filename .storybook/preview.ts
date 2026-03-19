import '../src/styles/global.css';

import type { Preview } from '@storybook/react-webpack5';

const preview: Preview = {
    parameters: {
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

    tags: ['autodocs']
};

export default preview;
