import { addons } from '@storybook/manager-api';
import { create } from '@storybook/theming/create';

const flexpriceTheme = create({
	base: 'light',

	// Brand
	brandTitle: 'FlexPrice — Component Library',
	brandUrl: 'https://flexprice.io',
	brandTarget: '_blank',

	// Accent: FlexPrice brand blue (#3293D9)
	colorPrimary: '#3293D9',
	colorSecondary: '#3293D9',

	// App-shell neutrals: matches src/index.css :root tokens
	appBg: '#F8FAFC', // page background
	appContentBg: '#FFFFFF', // card surface
	appPreviewBg: '#FFFFFF',
	appBorderColor: '#E5E5E5', // matches --border (hsl 0 0% 89.8%)
	appBorderRadius: 6, // FlexPrice's universal radius

	// Text — near-black foreground, Slate-500 muted
	textColor: '#0A0A0A',
	textInverseColor: '#FFFFFF',
	textMutedColor: '#64748B',

	// Toolbar
	barTextColor: '#64748B',
	barSelectedColor: '#3293D9',
	barHoverColor: '#3293D9',
	barBg: '#FFFFFF',

	// Form inputs
	inputBg: '#FFFFFF',
	inputBorder: '#E5E5E5',
	inputTextColor: '#0A0A0A',
	inputBorderRadius: 6,

	// Typography — match the app default (Inter loaded in src/index.css)
	fontBase: '"Inter", system-ui, -apple-system, "Segoe UI", sans-serif',
	fontCode: '"Fira Code", ui-monospace, SFMono-Regular, Menlo, monospace',
});

addons.setConfig({
	theme: flexpriceTheme,
	sidebar: {
		showRoots: true,
	},
});
