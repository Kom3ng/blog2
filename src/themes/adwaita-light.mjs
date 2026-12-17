// @ts-check

/**
 * GNOME Adwaita Light theme for Shiki, ported from Mofiqul/adwaita.nvim
 * (lua/adwaita/utils.lua and lua/adwaita/light.lua).
 */
const colors = {
	blue_1: '#99C1F1',
	blue_2: '#62A0EA',
	blue_3: '#3584E4',
	blue_4: '#1C71D8',
	blue_5: '#1A5FB4',
	blue_6: '#1B497E',
	blue_7: '#193D66',
	brown_1: '#CDAB8F',
	brown_2: '#B5835A',
	brown_3: '#986A44',
	brown_4: '#865E3C',
	brown_5: '#63452C',
	chameleon_3: '#4E9A06',
	dark_1: '#77767B',
	dark_2: '#5E5C64',
	dark_3: '#504E55',
	dark_4: '#3D3846',
	dark_5: '#241F31',
	dark_6: '#000000',
	green_1: '#8FF0A4',
	green_2: '#57E389',
	green_3: '#33D17A',
	green_4: '#2EC27E',
	green_5: '#26A269',
	green_6: '#1F7F56',
	green_7: '#1C6849',
	light_1: '#FFFFFF',
	light_2: '#FCFCFC',
	light_3: '#F6F5F4',
	light_4: '#DEDDDA',
	light_5: '#C0BFBC',
	light_6: '#B0AFAC',
	light_7: '#9A9996',
	orange_1: '#FFBE6F',
	orange_2: '#FFA348',
	orange_3: '#FF7800',
	orange_4: '#E66100',
	orange_5: '#C64600',
	purple_1: '#DC8ADD',
	purple_2: '#C061CB',
	purple_3: '#9141AC',
	purple_4: '#813D9C',
	purple_5: '#613583',
	red_1: '#F66151',
	red_2: '#ED333B',
	red_3: '#E01B24',
	red_4: '#C01C28',
	red_5: '#A51D2D',
	teal_1: '#93DDC2',
	teal_2: '#5BC8AF',
	teal_3: '#33B2A4',
	teal_4: '#26A1A2',
	teal_5: '#218787',
	violet_2: '#7D8AC7',
	violet_3: '#6362C8',
	violet_4: '#4E57BA',
	yellow_1: '#F9F06B',
	yellow_2: '#F8E45C',
	yellow_3: '#F6D32D',
	yellow_4: '#F5C211',
	yellow_5: '#E5A50A',
	yellow_6: '#D38B09',
};

const adwaitaLight = {
	name: 'adwaita-light',
	displayName: 'Adwaita Light',
	type: /** @type {'light'} */ ('light'),
	fg: colors.dark_3,
	bg: colors.light_3,
	colors: {
		'editor.foreground': colors.dark_3,
		'editor.background': colors.light_3,
		'editor.selectionBackground': colors.blue_1,
		'editor.lineHighlightBackground': colors.light_4,
		'editorLineNumber.foreground': colors.light_6,
		'editorLineNumber.activeForeground': colors.light_7,
		'editorWhitespace.foreground': colors.light_5,
		'editorError.foreground': colors.red_2,
		'editorWarning.foreground': colors.yellow_6,
		'editorInfo.foreground': colors.teal_5,
		'terminal.background': colors.light_3,
		'terminal.foreground': colors.dark_3,
		'terminal.ansiBlack': colors.dark_4,
		'terminal.ansiRed': colors.red_2,
		'terminal.ansiGreen': colors.green_5,
		'terminal.ansiYellow': colors.orange_3,
		'terminal.ansiBlue': colors.blue_4,
		'terminal.ansiMagenta': colors.purple_3,
		'terminal.ansiCyan': colors.teal_5,
		'terminal.ansiWhite': colors.light_4,
		'terminal.ansiBrightBlack': colors.dark_1,
		'terminal.ansiBrightRed': colors.red_1,
		'terminal.ansiBrightGreen': colors.green_3,
		'terminal.ansiBrightYellow': colors.orange_2,
		'terminal.ansiBrightBlue': colors.blue_2,
		'terminal.ansiBrightMagenta': colors.purple_1,
		'terminal.ansiBrightCyan': colors.teal_2,
		'terminal.ansiBrightWhite': colors.light_1,
	},
	settings: [
		// Comments
		{
			scope: ['comment', 'punctuation.definition.comment'],
			settings: { foreground: colors.dark_1 },
		},
		{
			scope: ['comment.block.documentation keyword', 'comment.block.documentation storage'],
			settings: { foreground: colors.dark_2 },
		},

		// Variables, parameters, properties, punctuation
		{
			scope: [
				'variable',
				'variable.other',
				'variable.parameter',
				'variable.other.property',
				'variable.other.object.property',
				'meta.object-literal.key',
				'punctuation',
				'meta.brace',
			],
			settings: { foreground: colors.dark_3 },
		},
		{
			scope: [
				'variable.language',
				'variable.language.this',
				'variable.language.self',
				'variable.language.super',
			],
			settings: { foreground: colors.orange_4, fontStyle: 'bold' },
		},
		{
			scope: [
				'punctuation.definition.template-expression',
				'punctuation.section.embedded',
				'punctuation.section.interpolation',
				'punctuation.definition.interpolation',
			],
			settings: { foreground: colors.teal_4 },
		},

		// Constants, numbers, booleans
		{
			scope: [
				'constant',
				'constant.numeric',
				'constant.other',
				'entity.name.constant',
				'variable.other.constant',
				'variable.other.enummember',
			],
			settings: { foreground: colors.violet_4 },
		},
		{
			scope: ['constant.language', 'support.constant'],
			settings: { foreground: colors.violet_4, fontStyle: 'bold' },
		},

		// Strings, escapes, regex
		{
			scope: ['string', 'constant.character'],
			settings: { foreground: colors.teal_5 },
		},
		{
			scope: ['string.unquoted.argument.shell'],
			settings: { foreground: colors.dark_3 },
		},
		{
			scope: ['constant.other.option.dash.shell', 'constant.other.option'],
			settings: { foreground: colors.violet_4 },
		},
		{
			scope: ['constant.character.escape', 'constant.other.placeholder', 'string.other.symbol'],
			settings: { foreground: colors.blue_3 },
		},
		{
			scope: ['string.regexp', 'constant.regexp'],
			settings: { foreground: colors.purple_3 },
		},

		// Keywords, control flow, storage, operators, preprocessor
		{
			scope: ['keyword', 'keyword.control', 'keyword.other', 'storage', 'storage.type', 'storage.modifier'],
			settings: { foreground: colors.orange_5, fontStyle: 'bold' },
		},
		{
			scope: ['keyword.operator'],
			settings: { foreground: colors.purple_4, fontStyle: '' },
		},
		{
			scope: [
				'keyword.operator.new',
				'keyword.operator.expression',
				'keyword.operator.word',
				'keyword.operator.logical.python',
				'keyword.operator.sizeof',
				'keyword.operator.alignof',
			],
			settings: { foreground: colors.orange_5, fontStyle: 'bold' },
		},
		{
			scope: ['keyword.control.trycatch', 'keyword.control.exception'],
			settings: { foreground: colors.orange_4, fontStyle: 'bold' },
		},
		{
			scope: ['meta.preprocessor', 'keyword.control.directive', 'punctuation.definition.directive'],
			settings: { foreground: colors.orange_4, fontStyle: '' },
		},
		{
			scope: [
				'keyword.control.directive.include',
				'keyword.control.directive.include punctuation.definition.directive',
			],
			settings: { foreground: colors.orange_5, fontStyle: 'bold' },
		},
		{
			scope: [
				'keyword.control.directive.define',
				'keyword.control.directive.define punctuation.definition.directive',
				'entity.name.function.preprocessor',
				'constant.other.macro',
			],
			settings: { foreground: colors.yellow_6, fontStyle: 'bold' },
		},
		{
			scope: ['entity.name.label', 'punctuation.definition.label'],
			settings: { foreground: colors.purple_2 },
		},

		// Types, classes, structs, primitives, namespaces
		{
			scope: [
				'entity.name.type',
				'entity.other.inherited-class',
				'support.type',
				'support.class',
				'meta.type.annotation entity.name.type',
			],
			settings: { foreground: colors.teal_5 },
		},
		{
			scope: [
				'storage.type.primitive',
				'storage.type.built-in',
				'storage.type.built-in.primitive',
				'storage.type.numeric',
				'entity.name.type.primitive',
				'entity.name.type.numeric',
				'support.type.primitive',
				'support.type.builtin',
			],
			settings: { foreground: colors.teal_5, fontStyle: 'bold' },
		},
		{
			scope: [
				'entity.name.type.class',
				'entity.name.type.struct',
				'entity.name.type.enum',
				'entity.name.type.interface',
				'entity.name.type.trait',
			],
			settings: { foreground: colors.teal_5, fontStyle: 'bold' },
		},
		{
			scope: ['entity.name.namespace', 'entity.name.type.namespace', 'entity.name.module'],
			settings: { foreground: colors.orange_4 },
		},

		// Functions, methods, macros, attributes/decorators
		{
			scope: [
				'entity.name.function',
				'support.function',
				'meta.function-call entity.name.function',
				'entity.name.command.shell',
			],
			settings: { foreground: colors.chameleon_3 },
		},
		{
			scope: ['entity.name.function.macro', 'support.macro'],
			settings: { foreground: colors.chameleon_3, fontStyle: 'bold' },
		},
		{
			scope: [
				'meta.attribute.rust',
				'entity.name.function.decorator',
				'meta.decorator',
				'storage.type.annotation',
			],
			settings: { foreground: colors.orange_4 },
		},

		// HTML / JSX / XML / CSS / YAML / JSON / TOML
		{
			scope: ['entity.name.tag', 'support.class.component'],
			settings: { foreground: colors.teal_5 },
		},
		{
			scope: ['punctuation.definition.tag'],
			settings: { foreground: colors.dark_3 },
		},
		{
			scope: ['entity.other.attribute-name'],
			settings: { foreground: colors.orange_4 },
		},
		{
			scope: [
				'entity.name.tag.yaml',
				'support.type.property-name.json',
				'support.type.property-name.toml',
				'entity.name.tag.toml',
				'keyword.other.definition.ini',
			],
			settings: { foreground: colors.orange_4, fontStyle: '' },
		},
		{
			scope: ['source.css support.type.property-name'],
			settings: { foreground: colors.dark_3 },
		},
		{
			scope: ['source.css support.constant.property-value', 'source.css meta.property-value'],
			settings: { foreground: colors.teal_5 },
		},
		{
			scope: ['source.css entity.other.attribute-name.class', 'source.css entity.other.attribute-name.id'],
			settings: { foreground: colors.orange_4 },
		},

		// Markdown / Markup / Diff / Invalid
		{
			scope: ['markup.heading', 'entity.name.section'],
			settings: { foreground: colors.teal_5, fontStyle: 'bold' },
		},
		{
			scope: ['markup.bold'],
			settings: { fontStyle: 'bold' },
		},
		{
			scope: ['markup.italic'],
			settings: { fontStyle: 'italic' },
		},
		{
			scope: ['markup.underline'],
			settings: { fontStyle: 'underline' },
		},
		{
			scope: ['markup.strikethrough'],
			settings: { fontStyle: 'strikethrough' },
		},
		{
			scope: ['markup.inline.raw', 'markup.fenced_code', 'markup.raw'],
			settings: { foreground: colors.violet_3 },
		},
		{
			scope: ['string.other.link.title', 'string.other.link.description'],
			settings: { foreground: colors.red_2 },
		},
		{
			scope: ['markup.underline.link', 'meta.link'],
			settings: { foreground: colors.blue_4, fontStyle: 'underline' },
		},
		{
			scope: ['markup.list', 'punctuation.definition.list'],
			settings: { foreground: colors.orange_4, fontStyle: 'bold' },
		},
		{
			scope: ['markup.quote'],
			settings: { foreground: colors.dark_1 },
		},
		{
			scope: ['markup.inserted', 'markup.inserted.diff'],
			settings: { foreground: colors.teal_3 },
		},
		{
			scope: ['markup.deleted', 'markup.deleted.diff'],
			settings: { foreground: colors.red_1 },
		},
		{
			scope: ['markup.changed', 'markup.changed.diff'],
			settings: { foreground: colors.orange_3 },
		},
		{
			scope: ['meta.diff.header', 'meta.diff.range'],
			settings: { foreground: colors.blue_4 },
		},
		{
			scope: ['invalid', 'invalid.illegal'],
			settings: { foreground: colors.red_3, fontStyle: 'underline' },
		},
	],
};

export default adwaitaLight;
