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
		options: {
			storySort: {
				order: ['Introduction', 'Design Tokens', 'Atoms', 'Molecules', 'Organisms', 'Advanced'],
			},
		},
	},
	tags: ['autodocs'],
};

export default preview;
