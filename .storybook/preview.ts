import '../src/index.css';
import type { Preview } from '@storybook/react';

const preview: Preview = {
	parameters: {
		layout: 'centered',
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i,
			},
		},
		// Match FlexPrice's actual app shell (--background = #F8FAFC in src/index.css)
		backgrounds: {
			default: 'flexprice',
			values: [
				{ name: 'flexprice', value: '#F8FAFC' },
				{ name: 'card', value: '#FFFFFF' },
				{ name: 'dark', value: '#0A0A0A' },
			],
		},
		options: {
			storySort: {
				order: ['Introduction', 'Design Tokens', 'Atoms', 'Molecules', 'Organisms', 'Advanced'],
			},
		},
	},
	tags: ['autodocs'],
};

export default preview;
