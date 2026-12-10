(function (blocks, element, blockEditor, components, i18n) {
	'use strict';

	const el = element.createElement;
	const __ = i18n.__;
	const RichText = blockEditor.RichText;
	const InspectorControls = blockEditor.InspectorControls;
	const useBlockProps = blockEditor.useBlockProps;
	const PanelBody = components.PanelBody;
	const SelectControl = components.SelectControl;

	const defaults = window.QuoteSnapBlockDefaults || {
		preset: 'editorial',
		cardWidth: 'balanced',
		cardAlign: 'center',
		typography: 'serif',
		accent: '#30343A'
	};

	const quoteIcon = el(
		'svg',
		{ viewBox: '0 0 24 24', width: 24, height: 24 },
		el('path', {
			d: 'M7.17 17c.51 0 .98-.29 1.2-.74l1.42-2.84c.14-.28.21-.58.21-.89V8c0-.55-.45-1-1-1H5c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1h2l-1.03 2.06c-.45.89.2 1.94 1.2 1.94zm10 0c.51 0 .98-.29 1.2-.74l1.42-2.84c.14-.28.21-.58.21-.89V8c0-.55-.45-1-1-1h-4c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1h2l-1.03 2.06c-.45.89.2 1.94 1.2 1.94z'
		})
	);

	blocks.registerBlockType('quotesnap/quote', {
		title: __('QuoteSnap Card', 'quotesnap'),
		description: __('An aesthetic quote card with 1-click Copy, Social Share, and PNG Download.', 'quotesnap'),
		icon: quoteIcon,
		category: 'text',
		keywords: ['quote', 'blockquote', 'share', 'tweet', 'png', 'quotesnap'],
		attributes: {
			quote:  { type: 'string', default: '' },
			author: { type: 'string', default: '' },
			preset: { type: 'string', default: '' },
			width:  { type: 'string', default: '' },
			align:  { type: 'string', default: '' }
		},
		edit: function (props) {
			const attrs = props.attributes;
			const setAttributes = props.setAttributes;

			const activePreset = attrs.preset || defaults.preset;
			const activeWidth  = attrs.width  || defaults.cardWidth;
			const activeAlign  = attrs.align  || defaults.cardAlign;

			const blockProps = useBlockProps({
				className: 'qs-blockquote qs-preset-' + activePreset + ' qs-width-' + activeWidth + ' qs-align-' + activeAlign + ' qs-typo-' + defaults.typography,
				style: { '--qs-accent': defaults.accent }
			});

			return el(
				element.Fragment,
				null,
				el(
					InspectorControls,
					null,
					el(
						PanelBody,
						{ title: __('QuoteSnap Style', 'quotesnap'), initialOpen: true },
						el(SelectControl, {
							label: __('Visual Preset', 'quotesnap'),
							value: attrs.preset,
							options: [
								{ label: __('Default (Plugin Setting)', 'quotesnap'), value: '' },
								{ label: __('Minimal Editorial', 'quotesnap'), value: 'editorial' },
								{ label: __('Soft Elevated Card', 'quotesnap'), value: 'card' },
								{ label: __('Dark Obsidian', 'quotesnap'), value: 'obsidian' },
								{ label: __('Soft Frost Glass', 'quotesnap'), value: 'glass' },
								{ label: __('Creative Studio', 'quotesnap'), value: 'creative' },
								{ label: __('Retro Typewriter', 'quotesnap'), value: 'typewriter' }
							],
							onChange: function (val) { setAttributes({ preset: val }); }
						}),
						el(SelectControl, {
							label: __('Card Width', 'quotesnap'),
							value: attrs.width,
							options: [
								{ label: __('Default (Plugin Setting)', 'quotesnap'), value: '' },
								{ label: __('Compact (540px)', 'quotesnap'), value: 'compact' },
								{ label: __('Balanced (680px)', 'quotesnap'), value: 'balanced' },
								{ label: __('Wide (840px)', 'quotesnap'), value: 'wide' },
								{ label: __('Full Container (100%)', 'quotesnap'), value: 'full' }
							],
							onChange: function (val) { setAttributes({ width: val }); }
						}),
						el(SelectControl, {
							label: __('Card Alignment', 'quotesnap'),
							value: attrs.align,
							options: [
								{ label: __('Default (Plugin Setting)', 'quotesnap'), value: '' },
								{ label: __('Centered', 'quotesnap'), value: 'center' },
								{ label: __('Left Aligned', 'quotesnap'), value: 'left' }
							],
							onChange: function (val) { setAttributes({ align: val }); }
						})
					)
				),
				el(
					'blockquote',
					blockProps,
					el('span', { className: 'qs-quote-mark', 'aria-hidden': 'true' }, '“'),
					el(
						'div',
						{ className: 'qs-quote-body' },
						el(RichText, {
							tagName: 'p',
							value: attrs.quote,
							placeholder: __('Write an inspiring quote…', 'quotesnap'),
							onChange: function (val) { setAttributes({ quote: val }); }
						}),
						el(RichText, {
							tagName: 'cite',
							value: attrs.author,
							placeholder: __('Author name (optional)', 'quotesnap'),
							allowedFormats: [],
							onChange: function (val) { setAttributes({ author: val }); }
						})
					),
					el(
						'div',
						{ className: 'qs-toolbar', style: { opacity: 0.65, pointerEvents: 'none' } },
						el(
							'div',
							{ className: 'qs-toolbar-left' },
							el('span', { className: 'qs-btn qs-btn-soft' }, __('Copy', 'quotesnap')),
							el('span', { className: 'qs-btn' }, __('Save PNG', 'quotesnap'))
						),
						el(
							'div',
							{ className: 'qs-toolbar-right' },
							el('span', { className: 'qs-icon-btn' }, '𝕏'),
							el('span', { className: 'qs-icon-btn' }, 'WA'),
							el('span', { className: 'qs-icon-btn' }, 'in')
						)
					)
				)
			);
		},
		save: function () {
			return null; // Dynamic server-side render
		}
	});
})(
	window.wp.blocks,
	window.wp.element,
	window.wp.blockEditor,
	window.wp.components,
	window.wp.i18n
);
